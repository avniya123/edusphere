"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Plus, Trash2, UserCog } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import type { PublicSessionUser } from "@/lib/rag-store";

export function AdminTeachersManager() {
  const [teachers, setTeachers] = useState<PublicSessionUser[]>([]);
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("teach2026");
  const [specialty, setSpecialty] = useState("Science & Mathematics");
  const [preferredLanguage, setPreferredLanguage] = useState<"en" | "te" | "hi">("en");
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void (async () => {
      const res = await fetch("/api/admin/teachers", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as { teachers?: PublicSessionUser[] };
        setTeachers(data.teachers ?? []);
      }
    })();
  }, []);

  const handleCreateTeacher = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    const res = await fetch("/api/admin/teachers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        username,
        password,
        subjectSpecialty: specialty,
        preferredLanguage,
      }),
    });
    const data = (await res.json()) as { error?: string; teachers?: PublicSessionUser[] };
    if (!res.ok) {
      setError(data.error ?? "Failed to create teacher account.");
      return;
    }
    if (data.teachers) setTeachers(data.teachers);
    setName("");
    setUsername("");
    setNotice("Teacher faculty account created and ready for portal sign-in.");
  };

  const handleDeleteTeacher = async (id: string) => {
    const res = await fetch(`/api/admin/teachers?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      const data = (await res.json()) as { teachers?: PublicSessionUser[] };
      if (data.teachers) setTeachers(data.teachers);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Teacher Roster & Faculty Accounts"
        subtitle="Enroll school teachers, assign subject specializations, and manage credentials securely with salted scrypt hashes."
      />

      {notice && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
          {notice}
        </div>
      )}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-900">
          {error}
        </div>
      )}

      <Card title="Add New Faculty Member">
        <form onSubmit={handleCreateTeacher} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="Full Name (e.g. Ravi Kumar)"
            className="min-h-10 rounded-xl border border-line bg-background px-3 text-sm"
          />
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            placeholder="Username (e.g. ravi.math)"
            className="min-h-10 rounded-xl border border-line bg-background px-3 text-sm"
          />
          <input
            type="text"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Initial password"
            className="min-h-10 rounded-xl border border-line bg-background px-3 text-sm"
          />
          <input
            type="text"
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
            placeholder="Subject Specialty"
            className="min-h-10 rounded-xl border border-line bg-background px-3 text-sm"
          />
          <div className="flex gap-2">
            <select
              value={preferredLanguage}
              onChange={(e) => setPreferredLanguage(e.target.value as "en" | "te" | "hi")}
              className="min-h-10 rounded-xl border border-line bg-background px-2.5 text-sm"
            >
              <option value="en">EN</option>
              <option value="te">TE</option>
              <option value="hi">HI</option>
            </select>
            <button
              type="submit"
              className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-primary px-3 text-sm font-semibold text-white hover:bg-primary/90"
            >
              <Plus className="size-4" aria-hidden />
              Add Teacher
            </button>
          </div>
        </form>
      </Card>

      <Card title={`Active Faculty (${teachers.length})`}>
        <div className="space-y-3">
          {teachers.map((tch) => (
            <div
              key={tch.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-background/60 p-4"
            >
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-secondary-soft text-sm font-bold text-secondary">
                  {tch.initials}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-foreground">{tch.name}</p>
                    <Badge variant="info">{tch.subjectSpecialty ?? "General Faculty"}</Badge>
                    <Badge variant="success">Active</Badge>
                  </div>
                  <p className="mt-0.5 text-xs text-muted">
                    Username: <code>{tch.username}</code> · Language: {tch.preferredLanguage.toUpperCase()}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 text-xs text-muted">
                  <UserCog className="size-3.5" aria-hidden />
                  scrypt protected
                </span>
                {teachers.length > 1 && (
                  <button
                    type="button"
                    onClick={() => void handleDeleteTeacher(tch.id)}
                    className="inline-flex items-center gap-1 rounded-xl border border-line bg-card px-2.5 py-1.5 text-xs font-semibold text-danger hover:bg-coral-soft"
                  >
                    <Trash2 className="size-3.5" aria-hidden />
                    Remove
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

