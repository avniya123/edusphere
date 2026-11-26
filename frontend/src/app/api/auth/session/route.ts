import { NextResponse } from "next/server";
import { getIntegrationReadiness } from "@/lib/server/env";
import { getServerSession } from "@/lib/server/next-session";
import {
  findUserById,
  getStudentProgressRecord,
  getVideoProgressMapDb,
  listCompletedChallengesDb,
  listNotificationsDb,
  listUsersByRole,
} from "@/lib/server/repository";

export async function GET(): Promise<NextResponse> {
  const readiness = getIntegrationReadiness();
  const tokenSession = await getServerSession();

  const demoRoster = readiness.demoQuickLoginEnabled
    ? {
        students: listUsersByRole("student")
          .filter((u) => u.isDemo)
          .map((u) => ({
            id: u.id,
            name: u.name,
            username: u.username,
            classGrade: u.classGrade,
            rollNumber: u.rollNumber,
            initials: u.initials,
            tone: u.tone,
            preferredLanguage: u.preferredLanguage,
          })),
        teachers: listUsersByRole("teacher")
          .filter((u) => u.isDemo)
          .map((u) => ({
            id: u.id,
            name: u.name,
            username: u.username,
            subjectSpecialty: u.subjectSpecialty,
          })),
        admins: listUsersByRole("admin")
          .filter((u) => u.isDemo)
          .map((u) => ({
            id: u.id,
            name: u.name,
            username: u.username,
          })),
      }
    : null;

  if (!tokenSession) {
    return NextResponse.json({
      authenticated: false,
      user: null,
      notifications: [],
      demoQuickLoginEnabled: readiness.demoQuickLoginEnabled,
      demoRoster,
    });
  }

  const user = findUserById(tokenSession.userId);
  if (!user || user.status !== "active") {
    return NextResponse.json({
      authenticated: false,
      user: null,
      notifications: [],
      demoQuickLoginEnabled: readiness.demoQuickLoginEnabled,
      demoRoster,
    });
  }

  return NextResponse.json({
    authenticated: true,
    user,
    progress: user.role === "student" ? getStudentProgressRecord(user.id) : null,
    videoProgress: user.role === "student" ? getVideoProgressMapDb(user.id) : {},
    completedChallenges: user.role === "student" ? listCompletedChallengesDb(user.id) : [],
    notifications: listNotificationsDb(user.role),
    demoQuickLoginEnabled: readiness.demoQuickLoginEnabled,
    demoRoster,
  });
}
