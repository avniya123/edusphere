"use client";

import { useCallback } from "react";
import type { TeachingLanguage } from "@/types";
import { readStoredJson, useStoredJson, writeStored } from "./local-store";

export interface StudentSettings {
  narrationEnabled: boolean;
  narrationSpeed: 0.75 | 1 | 1.25;
  captionsEnabled: boolean;
  largeText: boolean;
  highContrast: boolean;
}

export const DEFAULT_STUDENT_SETTINGS: StudentSettings = {
  narrationEnabled: true,
  narrationSpeed: 1,
  captionsEnabled: true,
  largeText: false,
  highContrast: false,
};

function settingsKey(studentId: string): string {
  return `edusphere.student.settings.${studentId || "default"}`;
}

export function readStudentSettings(studentId: string): StudentSettings {
  const stored = readStoredJson<Partial<StudentSettings>>(
    settingsKey(studentId),
    DEFAULT_STUDENT_SETTINGS,
  );
  return {
    ...DEFAULT_STUDENT_SETTINGS,
    ...stored,
  };
}

export function saveStudentSettings(
  studentId: string,
  next: Partial<StudentSettings>,
): StudentSettings {
  const merged = {
    ...readStudentSettings(studentId),
    ...next,
  };
  writeStored(settingsKey(studentId), JSON.stringify(merged));
  return merged;
}

export function useStudentSettings(studentId: string) {
  const current = useStoredJson<StudentSettings>(
    settingsKey(studentId),
    DEFAULT_STUDENT_SETTINGS,
  );
  const settings: StudentSettings = {
    ...DEFAULT_STUDENT_SETTINGS,
    ...current,
  };

  const updateSettings = useCallback(
    (patch: Partial<StudentSettings>) => {
      saveStudentSettings(studentId, patch);
    },
    [studentId],
  );

  const resetSettings = useCallback(() => {
    saveStudentSettings(studentId, DEFAULT_STUDENT_SETTINGS);
  }, [studentId]);

  return { settings, updateSettings, resetSettings };
}

export interface StudentSettingsLabels {
  title: string;
  subtitle: string;
  profileSection: string;
  languageSection: string;
  audioSection: string;
  accessibilitySection: string;
  accountSection: string;
}

export function getSettingsLabels(lang: TeachingLanguage): StudentSettingsLabels {
  if (lang === "te") {
    return {
      title: "సెట్టింగ్‌లు",
      subtitle: "మీ భాష, ఆడియో మరియు చదవడానికి సులభమైన సెట్టింగ్‌లను ఇక్కడ మార్చుకోండి.",
      profileSection: "విద్యార్థి వివరాలు",
      languageSection: "భాషా ఎంపిక",
      audioSection: "ధ్వని & వివరణ నియంత్రణలు",
      accessibilitySection: "చదవడానికి సులభమైన ఎంపికలు",
      accountSection: "ఖాతా",
    };
  }
  if (lang === "hi") {
    return {
      title: "सेटिंग्स",
      subtitle: "अपनी भाषा, आवाज़ और पढ़ने की सुविधा के अनुसार सेटिंग्स चुनें।",
      profileSection: "विद्यार्थी प्रोफ़ाइल",
      languageSection: "भाषा चुनें",
      audioSection: "आवाज़ और कैप्शन नियंत्रण",
      accessibilitySection: "सुगम पठन विकल्प",
      accountSection: "खाता",
    };
  }
  return {
    title: "Settings",
    subtitle: "Manage your learning language, voice narration, and reading comfort.",
    profileSection: "Student Profile",
    languageSection: "Language Preferences",
    audioSection: "Sound & Narration Controls",
    accessibilitySection: "Accessibility Options",
    accountSection: "Account",
  };
}

