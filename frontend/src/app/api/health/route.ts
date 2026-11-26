import { NextResponse } from "next/server";
import { getDb } from "@/lib/server/db";
import { getGpuServiceUrl, getIntegrationReadiness } from "@/lib/server/env";
import { getServerSession } from "@/lib/server/next-session";

export async function GET(): Promise<NextResponse> {
  const checkedAt = new Date().toISOString();
  let dbHealthy = false;
  let migrationCount = 0;

  try {
    const db = getDb();
    const row = db
      .prepare("SELECT COUNT(*) as c FROM _migrations")
      .get() as { c: number } | undefined;
    migrationCount = row?.c ?? 0;
    dbHealthy = migrationCount > 0;
  } catch (err) {
    console.error("[EduSphere Health DB Error]", err);
    dbHealthy = false;
  }

  let gpuStatus: {
    online: boolean;
    cudaAvailable: boolean;
    device: string | null;
    generatedVideoCount: number;
  } = {
    online: false,
    cudaAvailable: false,
    device: null,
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
        generated_video_count?: number;
      };
      gpuStatus = {
        online: true,
        cudaAvailable: Boolean(data.cuda_available),
        device: data.device ?? null,
        generatedVideoCount: data.generated_video_count ?? 0,
      };
    }
  } catch {
    // GPU microservice is optional at runtime
  }

  const readiness = getIntegrationReadiness();
  const session = await getServerSession();

  return NextResponse.json({
    status: dbHealthy ? "ok" : "degraded",
    checkedAt,
    database: {
      engine: "sqlite",
      healthy: dbHealthy,
      migrationsApplied: migrationCount,
    },
    integrations: {
      geminiConfigured: readiness.geminiConfigured,
      openaiConfigured: readiness.openaiConfigured,
      localLlmConfigured: readiness.localLlmConfigured,
      localLlmModel: readiness.localLlmModel,
      sessionSecretConfigured: readiness.sessionSecretConfigured,
      gpuServiceOnline: gpuStatus.online,
      gpuCudaAvailable: gpuStatus.cudaAvailable,
      generatedVideoCount: gpuStatus.generatedVideoCount,
      setupInstructions: session?.role === "admin" ? readiness.setupInstructions : [],
      // Only reveal internal GPU device string to admin diagnostics, never to student UI
      ...(session?.role === "admin" ? { gpuDevice: gpuStatus.device } : {}),
    },
  });
}

