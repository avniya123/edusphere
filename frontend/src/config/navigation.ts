import {
  BarChart3,
  BookCopy,
  BookOpen,
  BookText,
  CheckCircle2,
  Download,
  ClipboardList,
  FolderKanban,
  Home,
  LayoutDashboard,
  Library,
  PlayCircle,
  Presentation,
  Settings,
  Sparkles,
  TrendingUp,
  Upload,
  UserCog,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { TranslationKey } from "@/lib/i18n";
import type { Role } from "@/types";

export interface NavItem {
  labelKey: TranslationKey;
  mobileLabel?: string;
  href: string;
  icon: LucideIcon;
  /** Optional group heading shown above this item in the sidebar. */
  sectionKey?: TranslationKey;
}

export const navigation: Record<Role, NavItem[]> = {
  student: [
    { labelKey: "nav.home", mobileLabel: "Home", href: "/student", icon: Home },
    { labelKey: "nav.mySubjects", mobileLabel: "Subjects", href: "/student/syllabus", icon: BookOpen },
    { labelKey: "nav.myLessons", mobileLabel: "Lessons", href: "/student/lessons", icon: PlayCircle },
    { labelKey: "nav.practice", mobileLabel: "Practice", href: "/student/practice", icon: CheckCircle2 },
    { labelKey: "nav.activities", mobileLabel: "Activities", href: "/student/activities", icon: Sparkles },
    { labelKey: "nav.myProgress", mobileLabel: "Progress", href: "/student/progress", icon: TrendingUp },
    { labelKey: "nav.downloads", mobileLabel: "Downloads", href: "/student/downloads", icon: Download },
    { labelKey: "nav.settings", mobileLabel: "Settings", href: "/student/settings", icon: Settings },
  ],
  teacher: [
    { labelKey: "nav.dashboard", href: "/teacher", icon: LayoutDashboard },
    { labelKey: "nav.courseManagement", href: "/teacher/courses", icon: Presentation },
    { labelKey: "nav.contentManagement", href: "/teacher/content", icon: BookCopy },
    { labelKey: "nav.uploadMaterials", href: "/teacher/upload", icon: Upload },
    { labelKey: "nav.assignments", href: "/teacher/assignments", icon: ClipboardList },
    { labelKey: "nav.performance", href: "/teacher/performance", icon: BarChart3 },
  ],
  admin: [
    { labelKey: "nav.dashboard", href: "/admin", icon: LayoutDashboard },
    { labelKey: "nav.students", href: "/admin/students", icon: Users },
    { labelKey: "nav.teachers", href: "/admin/teachers", icon: UserCog },
    { labelKey: "nav.courseManagement", href: "/admin/courses", icon: BookText },
    { labelKey: "nav.libraryManagement", href: "/admin/library", icon: Library },
    { labelKey: "nav.contentManagement", href: "/admin/content", icon: FolderKanban },
    { labelKey: "nav.analytics", href: "/admin/analytics", icon: BarChart3 },
  ],
};

/** Legacy student routes still accessible via direct bookmark while hidden from primary nav. */
const offMenuRoutes: Record<string, TranslationKey> = {
  "/student/learning": "nav.myProgress",
  "/student/profile": "nav.settings",
  "/student/challenges": "nav.practice",
  "/student/languages": "nav.languages",
  "/student/library": "nav.library",
  "/student/reader": "nav.reader",
  "/student/videos": "nav.videos",
  "/student/labs": "nav.labs",
  "/student/journals": "nav.journals",
  "/student/achievements": "nav.achievements",
  "/student/offline": "nav.offline",
};

/** Title key for a route, whether or not it appears in the sidebar. */
export function findRouteLabel(role: Role, pathname: string): TranslationKey | undefined {
  return navigation[role].find((item) => item.href === pathname)?.labelKey ?? offMenuRoutes[pathname];
}
