"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Languages, Volume2, VolumeX } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { useLanguage } from "@/lib/language";

interface VoiceProbe {
  langCode: string;
  label: string;
  sampleText: string;
  available: boolean;
  voiceName?: string;
}

const SAMPLE_PROBES: Omit<VoiceProbe, "available" | "voiceName">[] = [
  {
    langCode: "te-IN",
    label: "Telugu (తెలుగు) • Native SCERT Voice",
    sampleText: "నమస్కారం! ఈరోజు మనం నీటి చక్రం గురించి చాలా సులభంగా తెలుసుకుందాం.",
  },
  {
    langCode: "hi-IN",
    label: "Hindi (हिन्दी) • Devanagari Voice",
    sampleText: "नमस्ते! आज हम एक आसान उदाहरण से विज्ञान का यह नियम समझेंगे।",
  },
  {
    langCode: "en-IN",
    label: "English (India) • Concept Tutor Voice",
    sampleText: "Hello! Let us explore why everyday science works using a visual story.",
  },
];

export default function StudentLanguagesPage() {
  const { lang, setLang } = useLanguage();
  const [probes, setProbes] = useState<VoiceProbe[]>(
    SAMPLE_PROBES.map((p) => ({ ...p, available: false })),
  );

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const inspect = () => {
      const voices = window.speechSynthesis.getVoices();
      setProbes(
        SAMPLE_PROBES.map((p) => {
          const prefix = p.langCode.split("-")[0];
          const match = voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
          return {
            ...p,
            available: Boolean(match),
            voiceName: match?.name,
          };
        }),
      );
    };
    inspect();
    window.speechSynthesis.addEventListener("voiceschanged", inspect);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", inspect);
  }, []);

  const speakPreview = (probe: VoiceProbe) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window) || !probe.available) return;
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(probe.sampleText);
    utt.lang = probe.langCode;
    utt.rate = 0.96;
    const voices = window.speechSynthesis.getVoices();
    const match = voices.find((v) => v.lang.toLowerCase().startsWith(probe.langCode.split("-")[0]));
    if (match) utt.voice = match;
    window.speechSynthesis.speak(utt);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Language Intelligence & Native Voice Support"
        subtitle="EduSphere teaches Telugu in pure Telugu script, Hindi in Devanagari, and English in clear classroom English — never mixing scripts awkwardly."
      />

      <Card title="Preferred Portal Interface Language">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setLang("en")}
            className={`rounded-xl border px-4 py-2 text-sm font-bold ${
              lang === "en" ? "border-primary bg-primary text-white" : "border-line bg-background"
            }`}
          >
            English Portal
          </button>
          <button
            type="button"
            onClick={() => setLang("te")}
            className={`rounded-xl border px-4 py-2 text-sm font-bold ${
              lang === "te" ? "border-primary bg-primary text-white" : "border-line bg-background"
            }`}
          >
            తెలుగు పోర్టల్ (Telugu)
          </button>
          <Link
            href="/student/syllabus"
            className="ml-auto inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            Open AI Visual Tutor <ArrowRight className="size-4" />
          </Link>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-3">
        {probes.map((probe) => (
          <Card key={probe.langCode} className="flex flex-col justify-between p-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <Languages className="size-5 text-primary" aria-hidden />
                <Badge variant={probe.available ? "success" : "warning"}>
                  {probe.available ? "Native Voice Ready" : "Install OS Voice Pack"}
                </Badge>
              </div>
              <h3 className="mt-3 font-bold text-foreground">{probe.label}</h3>
              <p className="mt-2 rounded-xl bg-background p-3 text-sm leading-relaxed text-foreground">
                {probe.sampleText}
              </p>
              {probe.voiceName && (
                <p className="mt-2 flex items-center gap-1 text-xs text-emerald-700">
                  <CheckCircle2 className="size-3.5" aria-hidden /> Active: {probe.voiceName}
                </p>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-line">
              {probe.available ? (
                <button
                  type="button"
                  onClick={() => speakPreview(probe)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2 text-xs font-bold text-white hover:bg-primary/90"
                >
                  <Volume2 className="size-4" aria-hidden />
                  Test Native Voice Audio
                </button>
              ) : (
                <p className="flex items-center gap-1.5 text-xs text-muted">
                  <VolumeX className="size-4 shrink-0 text-amber-600" aria-hidden />
                  Script displays natively; browser has no {probe.langCode} TTS pack installed, so English narration fallback is never faked.
                </p>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

