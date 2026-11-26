import crypto from "node:crypto";
import { dataDir, fromRoot, repoRoot } from "@/lib/server/paths";

let ephemeralProdSecret: string | null = null;

export function getDbPath(): string {
  const configured = process.env.EDUSPHERE_DB_PATH?.trim();
  if (configured) {
    return fromRoot(configured);
  }
  return dataDir("edusphere.db");
}

export function getSessionSecret(): string {
  const envSecret = process.env.EDUSPHERE_SESSION_SECRET?.trim();
  if (envSecret && envSecret.length >= 16) {
    return envSecret;
  }
  if (process.env.NODE_ENV === "production") {
    if (!ephemeralProdSecret) {
      console.warn(
        "[EduSphere Security] EDUSPHERE_SESSION_SECRET is missing or <16 chars. Generating ephemeral process secret; sessions will reset on restart.",
      );
      ephemeralProdSecret = crypto.randomBytes(32).toString("hex");
    }
    return ephemeralProdSecret;
  }
  return crypto
    .createHash("sha256")
    .update(`edusphere-local-dev:${repoRoot()}`)
    .digest("hex");
}

export function getGpuServiceUrl(): string {
  return (process.env.GPU_SERVICE_URL?.trim() || "http://127.0.0.1:8765").replace(/\/+$/, "");
}

export function getLocalLlmConfig(): { url: string | null; model: string } {
  const url = process.env.LOCAL_LLM_URL?.trim() || null;
  const model = process.env.LOCAL_LLM_MODEL?.trim() || "qwen2.5:7b-instruct";
  return { url: url ? url.replace(/\/+$/, "") : null, model };
}

export interface IntegrationReadiness {
  geminiConfigured: boolean;
  openaiConfigured: boolean;
  localLlmConfigured: boolean;
  localLlmModel: string;
  gpuServiceUrl: string;
  sessionSecretConfigured: boolean;
  demoQuickLoginEnabled: boolean;
  setupInstructions: string[];
}

/**
 * Returns non-secret readiness flags so admins can inspect configured integrations
 * honestly without ever exposing API keys or credentials to browsers.
 */
export function getIntegrationReadiness(): IntegrationReadiness {
  const geminiConfigured = Boolean(process.env.GEMINI_API_KEY?.trim());
  const openaiConfigured = Boolean(process.env.OPENAI_API_KEY?.trim());
  const localLlm = getLocalLlmConfig();
  const localLlmConfigured = Boolean(localLlm.url);
  const sessionSecretConfigured = Boolean(
    process.env.EDUSPHERE_SESSION_SECRET?.trim() &&
      process.env.EDUSPHERE_SESSION_SECRET.trim().length >= 16,
  );
  const demoQuickLoginEnabled = process.env.NEXT_PUBLIC_ENABLE_DEMO_QUICK_LOGIN !== "false";

  const setupInstructions: string[] = [];
  if (!geminiConfigured && !openaiConfigured && !localLlmConfigured) {
    setupInstructions.push(
      "Set GEMINI_API_KEY, OPENAI_API_KEY, or LOCAL_LLM_URL (e.g. Ollama) in .env.local to enable live generative explanations alongside verified pre-generated curriculum lessons.",
    );
  }
  if (!sessionSecretConfigured) {
    setupInstructions.push(
      "Set EDUSPHERE_SESSION_SECRET (32+ chars) in .env.local before production deployment.",
    );
  }

  return {
    geminiConfigured,
    openaiConfigured,
    localLlmConfigured,
    localLlmModel: localLlm.model,
    gpuServiceUrl: getGpuServiceUrl(),
    sessionSecretConfigured,
    demoQuickLoginEnabled,
    setupInstructions,
  };
}

