import { NextResponse } from "next/server";
import { getGpuServiceUrl, getIntegrationReadiness } from "@/lib/server/env";
import { requireApiRole } from "@/lib/server/next-session";
import { getPlatformAnalyticsDb } from "@/lib/server/repository";

export async function GET(): Promise<NextResponse> {
  const auth = await requireApiRole(["admin", "teacher"]);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const analytics = getPlatformAnalyticsDb();
  const readiness = getIntegrationReadiness();

  let gpuStatus: {
    online: boolean;
    cudaAvailable: boolean;
    device: string | null;
    vramMb: number;
    generatedVideoCount: number;
  } = {
    online: false,
    cudaAvailable: false,
    device: null,
    vramMb: 0,
    generatedVideoCount: 0,
  };

  try {
    const res = await fetch(`${getGpuServiceUrl()}/api/gpu/status`, {
      signal: AbortSignal.timeout(400),
    });
    if (res.ok) {
      const data = (await res.json()) as {
        cuda_available?: boolean;
        device?: string;
        vram_mb?: number;
        generated_video_count?: number;
      };
      gpuStatus = {
        online: true,
        cudaAvailable: Boolean(data.cuda_available),
        device: data.device ?? null,
        vramMb: data.vram_mb ?? 0,
        generatedVideoCount: data.generated_video_count ?? 0,
      };
    }
  } catch {
    // GPU worker optional
  }

  return NextResponse.json({
    ...analytics,
    integrations: {
      geminiConfigured: readiness.geminiConfigured,
      openaiConfigured: readiness.openaiConfigured,
      localLlmConfigured: readiness.localLlmConfigured,
      localLlmModel: readiness.localLlmModel,
      sessionSecretConfigured: readiness.sessionSecretConfigured,
      setupInstructions: auth.session.role === "admin" ? readiness.setupInstructions : [],
      gpuStatus,
    },
  });
}

