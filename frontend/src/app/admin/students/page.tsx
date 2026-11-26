import { Suspense } from "react";
import { MasterAdminStudents } from "@/components/admin/MasterAdminStudents";
import { LoadingScreen } from "@/components/ui/LoadingScreen";

export default function AdminStudentsPage() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <MasterAdminStudents />
    </Suspense>
  );
}
