"""A tiny Chrome DevTools client: open the drawing board page and take screenshots of stills.

No Selenium or Puppeteer is needed: headless Chrome is started with a debugging port, and the few
CDP calls we use are sent over its websocket.
"""

from __future__ import annotations

import base64
import json
import os
import shutil
import subprocess
import tempfile
import time
import urllib.request
from pathlib import Path

import cv2
import numpy as np
from websockets.sync.client import connect

CHROME_CANDIDATES = (
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
)


def find_chrome() -> str:
    env = os.environ.get("CHROME_PATH", "").strip()
    if env and Path(env).exists():
        return env
    for c in CHROME_CANDIDATES:
        if Path(c).exists():
            return c
    found = shutil.which("chrome") or shutil.which("google-chrome") or shutil.which("chromium") or shutil.which("msedge")
    if found:
        return found
    raise RuntimeError("Chrome or Edge was not found. Install one, or set CHROME_PATH to its executable.")


class Chrome:
    """Headless Chrome with one page, driven over CDP."""

    def __init__(self, width: int = 1280, height: int = 720) -> None:
        self.width, self.height = width, height
        self._profile = tempfile.mkdtemp(prefix="edusphere-render-")
        self._next_id = 0
        args = [
            find_chrome(),
            "--headless=new",
            "--remote-debugging-port=0",
            f"--user-data-dir={self._profile}",
            "--no-first-run",
            "--no-default-browser-check",
            "--disable-extensions",
            "--hide-scrollbars",
            "--mute-audio",
            "--force-device-scale-factor=1",
            f"--window-size={width},{height}",
            "about:blank",
        ]
        self._proc = subprocess.Popen(args, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        port_file = Path(self._profile) / "DevToolsActivePort"
        deadline = time.time() + 30
        while not port_file.exists():
            if time.time() > deadline or self._proc.poll() is not None:
                self.close()
                raise RuntimeError("Chrome did not start.")
            time.sleep(0.1)
        port = int(port_file.read_text().splitlines()[0])
        pages: list[dict] = []
        for _ in range(100):
            with urllib.request.urlopen(f"http://127.0.0.1:{port}/json/list", timeout=5) as r:
                pages = [p for p in json.load(r) if p.get("type") == "page"]
            if pages:
                break
            time.sleep(0.1)
        if not pages:
            self.close()
            raise RuntimeError("Chrome opened no page.")
        self._ws = connect(pages[0]["webSocketDebuggerUrl"], max_size=None, open_timeout=15)
        self.call("Page.enable")
        self.call("Runtime.enable")
        self.call(
            "Emulation.setDeviceMetricsOverride",
            {"width": width, "height": height, "deviceScaleFactor": 1, "mobile": False},
        )
        self.call("Emulation.setDefaultBackgroundColorOverride", {"color": {"r": 0, "g": 0, "b": 0, "a": 0}})

    # ------------------------------------------------------------------ protocol

    def call(self, method: str, params: dict | None = None, timeout: float = 120) -> dict:
        self._next_id += 1
        mid = self._next_id
        self._ws.send(json.dumps({"id": mid, "method": method, "params": params or {}}))
        deadline = time.time() + timeout
        while True:
            raw = self._ws.recv(timeout=max(0.1, deadline - time.time()))
            msg = json.loads(raw)
            if msg.get("id") == mid:
                if "error" in msg:
                    raise RuntimeError(f"{method}: {msg['error'].get('message')}")
                return msg.get("result", {})

    def evaluate(self, expression: str, timeout: float = 120):
        res = self.call(
            "Runtime.evaluate",
            {"expression": expression, "awaitPromise": True, "returnByValue": True},
            timeout=timeout,
        )
        if "exceptionDetails" in res:
            detail = res["exceptionDetails"]
            raise RuntimeError(f"page error: {detail.get('exception', {}).get('description') or detail.get('text')}")
        return res.get("result", {}).get("value")

    # ------------------------------------------------------------------ page

    def open(self, url: str, ready_timeout: float = 180) -> None:
        self.call("Page.navigate", {"url": url})
        deadline = time.time() + ready_timeout
        while time.time() < deadline:
            try:
                if self.evaluate("!!(window.__harness && window.__harness.ready)", timeout=10):
                    return
            except Exception:  # noqa: BLE001 - the page is still compiling or loading
                pass
            time.sleep(0.5)
        raise RuntimeError(f"The drawing board page did not load: {url}")

    def show(self, view: dict) -> np.ndarray:
        """Paint `view` and return the screenshot: BGR for opaque views, BGRA for transparent sprites."""
        rect = self.evaluate(f"window.__harness.show({json.dumps(view, ensure_ascii=False)})")
        shot = self.call(
            "Page.captureScreenshot",
            {
                "format": "png",
                "fromSurface": True,
                "captureBeyondViewport": False,
                "clip": {"x": rect["x"], "y": rect["y"], "width": rect["w"], "height": rect["h"], "scale": 1},
            },
        )
        flag = cv2.IMREAD_UNCHANGED if view["mode"] in ("presenter", "caption") else cv2.IMREAD_COLOR
        img = cv2.imdecode(np.frombuffer(base64.b64decode(shot["data"]), np.uint8), flag)
        if img is None:
            raise RuntimeError("Could not decode a screenshot.")
        return img

    # ------------------------------------------------------------------ lifecycle

    def close(self) -> None:
        try:
            self._ws.close()
        except Exception:  # noqa: BLE001
            pass
        proc = getattr(self, "_proc", None)
        if proc and proc.poll() is None:
            proc.terminate()
            try:
                proc.wait(timeout=8)
            except subprocess.TimeoutExpired:
                proc.kill()
        shutil.rmtree(getattr(self, "_profile", ""), ignore_errors=True)

    def __enter__(self) -> "Chrome":
        return self

    def __exit__(self, *exc) -> None:
        self.close()
