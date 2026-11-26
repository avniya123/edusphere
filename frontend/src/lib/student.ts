"use client";

import { defaultStudent, findStudent } from "@/data/students";
import type { StudentProfile } from "@/types";
import { useStoredString, writeStored } from "./local-store";
import { useActiveRagStudent } from "./rag-store";
import { ragStudentToProfile, signIn } from "./session";

export { ragStudentToProfile };
export const STUDENT_KEY = "edusphere.demo.student";

/** The active student profile (prefers credential-logged-in RAG student). */
export function useStudent(): StudentProfile {
  const stored = useStoredString(STUDENT_KEY);
  const { student: activeRagStudent } = useActiveRagStudent();

  if (activeRagStudent) {
    return ragStudentToProfile(activeRagStudent);
  }
  return findStudent(stored) ?? defaultStudent;
}

/** Select a student profile and open the student session. */
export function selectStudent(id: string) {
  writeStored(STUDENT_KEY, id);
  signIn("student");
}
