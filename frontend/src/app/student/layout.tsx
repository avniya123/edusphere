import { PortalShell } from "@/components/layout/PortalShell";

export const instant = false;

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return <PortalShell role="student">{children}</PortalShell>;
}
