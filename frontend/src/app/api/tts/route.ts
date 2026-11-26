import { NextResponse } from "next/server";
import { getGpuServiceUrl } from "@/lib/server/env";

export const instant = false;

interface TtsRequestBody {
  text: string;
  lang?: string;
  gender?: "female" | "male";
  rate?: number;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as TtsRequestBody;
    if (!body || !body.text || !body.text.trim()) {
      return NextResponse.json({ error: "Text is required for TTS." }, { status: 400 });
    }

    const gpuUrl = getGpuServiceUrl();
    try {
      const res = await fetch(`${gpuUrl}/api/gpu/synthesize-speech`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: body.text.trim(),
          lang: body.lang ?? "te",
          gender: body.gender ?? "female",
          rate: body.rate ?? 1.0,
        }),
        signal: AbortSignal.timeout(3500),
      });

      if (res.ok) {
        const data = await res.json();
        return NextResponse.json(data);
      }
    } catch {
      // GPU service offline or timed out; instruct client to use browser speech synthesis
    }

    return NextResponse.json({
      fallback: true,
      message: "Neural TTS microservice standby. Using browser speech synthesis.",
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "TTS request failed";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

