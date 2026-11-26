"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState, type FormEvent } from "react";
import {
  AlertCircle,
  BookOpen,
  Check,
  Copy,
  Database,
  Eye,
  EyeOff,
  GraduationCap,
  Layers,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { toneClasses } from "@/components/ui/tone";
import {
  allSyllabusSubjects,
  getAllSyllabusChunks,
} from "@/data/telangana-syllabus";
import {
  addCustomRagChunk,
  createRagStudentApi,
  deleteCustomRagChunk,
  deleteRagStudentApi,
  updateRagStudentApi,
  useAllStudentsRagProgress,
  useCustomRagChunks,
  useRagStudents,
} from "@/lib/rag-store";
import type { ClassGrade, RagStudentAccount } from "@/types/rag";

const ALL_CLASSES: ClassGrade[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const SUBJECT_PRESETS = [
  { id: "mathematics", label: "Mathematics" },
  { id: "science", label: "Science / EVS" },
  { id: "english", label: "English" },
  { id: "telugu", label: "Telugu" },
  { id: "social-studies", label: "Social Studies" },
];

function suggestUsername(name: string, grade: ClassGrade): string {
  const firstWord = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .split(/\s+/)[0];
  return firstWord ? `${firstWord}${grade}` : "";
}

function suggestRollNumber(
  grade: ClassGrade,
  students: RagStudentAccount[],
): string {
  const countInClass = students.filter((s) => s.classGrade === grade).length + 1;
  const gradePad = String(grade).padStart(2, "0");
  const seqPad = String(countInClass).padStart(2, "0");
  return `TS-${gradePad}-${seqPad}`;
}

function generateStudentPassword(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `edu${num}`;
}

function slugify(value: string): string {
  return (
    value
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "general"
  );
}

function classOptionLabel(grade: ClassGrade): string {
  if (grade === 3 || grade === 6) {
    return `Class ${grade} (Full Telangana SCERT Syllabus)`;
  }
  return `Class ${grade}`;
}

export function MasterAdminStudents() {
  const searchParams = useSearchParams();
  const paramTab: "students" | "rag" =
    searchParams.get("tab") === "rag" ? "rag" : "students";
  const [tabOverride, setTabOverride] = useState<{
    param: "students" | "rag";
    tab: "students" | "rag";
  } | null>(null);
  const activeTab =
    tabOverride && tabOverride.param === paramTab ? tabOverride.tab : paramTab;
  const setActiveTab = (tab: "students" | "rag") =>
    setTabOverride({ param: paramTab, tab });

  const { students } = useRagStudents();
  const { chunks: customChunks } = useCustomRagChunks();
  const { progressMap } = useAllStudentsRagProgress();

  const builtInChunks = useMemo(() => getAllSyllabusChunks(), []);

  // Summary metrics
  const classesCovered = useMemo(
    () => new Set(students.map((s) => s.classGrade)).size,
    [students],
  );

  /* -------------------- Add Student Form State -------------------- */
  const [showAddForm, setShowAddForm] = useState(true);
  const [newName, setNewName] = useState("");
  const [newClass, setNewClass] = useState<ClassGrade>(3);
  const [newRoll, setNewRoll] = useState("");
  const [rollTouched, setRollTouched] = useState(false);
  const [newUsername, setNewUsername] = useState("");
  const [usernameTouched, setUsernameTouched] = useState(false);
  const [newPassword, setNewPassword] = useState("edu2026");
  const [showNewPass, setShowNewPass] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [createdStudent, setCreatedStudent] = useState<RagStudentAccount | null>(
    null,
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const effectiveRoll = rollTouched
    ? newRoll
    : suggestRollNumber(newClass, students);

  const handleNameChange = (val: string) => {
    setNewName(val);
    if (!usernameTouched) {
      setNewUsername(suggestUsername(val, newClass));
    }
    if (formError) setFormError(null);
  };

  const handleClassChange = (grade: ClassGrade) => {
    setNewClass(grade);
    if (!usernameTouched) {
      setNewUsername(suggestUsername(newName, grade));
    }
    if (!rollTouched) {
      setNewRoll(suggestRollNumber(grade, students));
    }
    if (formError) setFormError(null);
  };

  const [createdPasswordReceipt, setCreatedPasswordReceipt] = useState<string | null>(null);
  const handleCreateStudent = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);

    const assignedPass = newPassword.trim();
    const res = await createRagStudentApi({
      name: newName,
      username: newUsername,
      password: assignedPass,
      classGrade: newClass,
      rollNumber: effectiveRoll,
    });

    if (!res.ok) {
      setFormError(res.error);
      return;
    }

    setCreatedStudent(res.student);
    setCreatedPasswordReceipt(assignedPass);
    setNewName("");
    setNewUsername("");
    setUsernameTouched(false);
    setNewRoll("");
    setRollTouched(false);
    setNewPassword(generateStudentPassword());
  };

  const copyCredentials = async (s: RagStudentAccount) => {
    const passHint =
      createdStudent?.id === s.id && createdPasswordReceipt
        ? `Password: ${createdPasswordReceipt}`
        : "Password: (set securely; use Edit to reset)";
    const text = `EduSphere Login\nName: ${s.name}\nClass: Class ${s.classGrade}\nUsername: ${s.username}\n${passHint}`;
    try {
      await navigator.clipboard?.writeText(text);
      setCopiedId(s.id);
      setTimeout(() => setCopiedId((prev) => (prev === s.id ? null : prev)), 2000);
    } catch {
      // Clipboard API unavailable; ignore gracefully
    }
  };

  /* -------------------- Student List Filter & Row State -------------------- */
  const [searchQuery, setSearchQuery] = useState("");
  const [classFilter, setClassFilter] = useState<"all" | ClassGrade>("all");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Inline Edit state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editClass, setEditClass] = useState<ClassGrade>(3);
  const [editRoll, setEditRoll] = useState("");
  const [editUsername, setEditUsername] = useState("");
  const [editPassword, setEditPassword] = useState("");
  const [editError, setEditError] = useState<string | null>(null);

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return students.filter((s) => {
      if (classFilter !== "all" && s.classGrade !== classFilter) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.username.toLowerCase().includes(q) ||
        (s.rollNumber?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [students, searchQuery, classFilter]);

  const startEditing = (s: RagStudentAccount) => {
    setEditingId(s.id);
    setEditName(s.name);
    setEditClass(s.classGrade);
    setEditRoll(s.rollNumber ?? "");
    setEditUsername(s.username);
    setEditPassword("");
    setEditError(null);
    setConfirmDeleteId(null);
  };

  const saveEdit = async () => {
    if (!editingId) return;
    const cleanName = editName.trim();
    const cleanUser = editUsername.trim();
    const cleanPass = editPassword.trim();

    if (!cleanName || !cleanUser) {
      setEditError("Name and username cannot be empty.");
      return;
    }

    const res = await updateRagStudentApi(editingId, {
      name: cleanName,
      classGrade: editClass,
      rollNumber: editRoll.trim() || null,
      username: cleanUser,
      ...(cleanPass ? { password: cleanPass } : {}),
    });

    if (!res.ok) {
      setEditError(res.error);
      return;
    }
    setEditingId(null);
    setEditError(null);
  };

  /* -------------------- Custom RAG Knowledge Chunk Form -------------------- */
  const [ragClass, setRagClass] = useState<ClassGrade>(3);
  const [ragSubjectPreset, setRagSubjectPreset] = useState("mathematics");
  const [ragCustomSubject, setRagCustomSubject] = useState("");
  const [ragLessonOrder, setRagLessonOrder] = useState(1);
  const [ragLessonTitle, setRagLessonTitle] = useState("");
  const [ragTopicTitle, setRagTopicTitle] = useState("");
  const [ragContent, setRagContent] = useState("");
  const [ragKeywords, setRagKeywords] = useState("");
  const [ragKeyPoints, setRagKeyPoints] = useState("");
  const [ragExamples, setRagExamples] = useState("");
  const [ragNotice, setRagNotice] = useState<string | null>(null);
  const [ragError, setRagError] = useState<string | null>(null);

  const handleAddChunk = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setRagError(null);
    setRagNotice(null);

    const subjectName =
      ragSubjectPreset === "custom"
        ? ragCustomSubject.trim()
        : (SUBJECT_PRESETS.find((p) => p.id === ragSubjectPreset)?.label ??
          "General");

    if (!subjectName) {
      setRagError("Please specify a subject name.");
      return;
    }
    if (!ragLessonTitle.trim() || !ragTopicTitle.trim() || !ragContent.trim()) {
      setRagError("Lesson title, topic title, and content are required.");
      return;
    }

    const subjectId = `${slugify(subjectName)}-c${ragClass}`;
    const lessonTitle = ragLessonTitle.trim();
    const topicTitle = ragTopicTitle.trim();
    const keywords = ragKeywords
      .split(",")
      .map((k) => k.trim())
      .filter(Boolean);
    const keyPoints = ragKeyPoints
      .split("\n")
      .map((k) => k.trim())
      .filter(Boolean);
    const examples = ragExamples
      .split("\n")
      .map((k) => k.trim())
      .filter(Boolean);

    addCustomRagChunk({
      classGrade: ragClass,
      subjectId,
      subjectName,
      lessonId: `custom-lesson-${slugify(lessonTitle)}-${Date.now()}`,
      lessonOrder: Math.max(1, ragLessonOrder),
      lessonTitle,
      topicId: `custom-topic-${slugify(topicTitle)}-${Date.now()}`,
      topicOrder: 1,
      topicTitle,
      text: `${topicTitle}. ${ragContent.trim()}`,
      keywords: keywords.length > 0 ? keywords : [topicTitle.toLowerCase()],
      keyPoints,
      examples,
    });

    setRagNotice(
      `Added custom RAG chunk "${topicTitle}" for Class ${ragClass} (${subjectName}).`,
    );
    setRagLessonTitle("");
    setRagTopicTitle("");
    setRagContent("");
    setRagKeywords("");
    setRagKeyPoints("");
    setRagExamples("");
  };

  return (
    <>
      <PageHeader
        title="Master Admin · Students & RAG Syllabus"
        subtitle="Add students, assign Classes 1–10, manage login credentials, and enrich the Telangana SCERT RAG knowledge base."
      />

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-line bg-card p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted">Total Students</span>
            <span className="grid size-9 place-items-center rounded-xl bg-primary-soft text-primary">
              <Users className="size-4" aria-hidden />
            </span>
          </div>
          <p className="mt-2 text-2xl font-bold">{students.length}</p>
          <p className="mt-1 text-xs text-muted">Active credential accounts</p>
        </div>

        <div className="rounded-2xl border border-line bg-card p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted">
              Classes Covered
            </span>
            <span className="grid size-9 place-items-center rounded-xl bg-secondary-soft text-[#0b7a6e]">
              <GraduationCap className="size-4" aria-hidden />
            </span>
          </div>
          <p className="mt-2 text-2xl font-bold">{classesCovered} / 10</p>
          <p className="mt-1 text-xs text-muted">Classes 1 through 10</p>
        </div>

        <div className="rounded-2xl border border-line bg-card p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted">
              SCERT Syllabus Ready
            </span>
            <span className="grid size-9 place-items-center rounded-xl bg-accent-soft text-[#8a5a00]">
              <BookOpen className="size-4" aria-hidden />
            </span>
          </div>
          <p className="mt-2 text-2xl font-bold">
            Class 3 &amp; 6
          </p>
          <p className="mt-1 text-xs text-muted">
            {allSyllabusSubjects.length} textbooks · {builtInChunks.length} chunks
          </p>
        </div>

        <button
          type="button"
          onClick={() => setActiveTab("rag")}
          className="rounded-2xl border border-line bg-card p-5 text-left shadow-card transition-colors hover:border-primary/40"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted">
              Custom Curriculum Modules
            </span>
            <span className="grid size-9 place-items-center rounded-xl bg-coral-soft text-[#b13a3a]">
              <Database className="size-4" aria-hidden />
            </span>
          </div>
          <p className="mt-2 text-2xl font-bold">{customChunks.length}</p>
          <p className="mt-1 text-xs font-medium text-primary">
            Click to add or manage modules →
          </p>
        </button>
      </div>

      {/* Tab Switcher */}
      <div className="mt-6 flex flex-wrap items-center gap-2 border-b border-line pb-3">
        <button
          type="button"
          onClick={() => setActiveTab("students")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
            activeTab === "students"
              ? "bg-primary text-white"
              : "bg-card text-muted hover:bg-background hover:text-foreground"
          }`}
        >
          <Users className="size-4" aria-hidden />
          Students &amp; Class Assignment ({students.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("rag")}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
            activeTab === "rag"
              ? "bg-primary text-white"
              : "bg-card text-muted hover:bg-background hover:text-foreground"
          }`}
        >
          <Database className="size-4" aria-hidden />
          RAG Knowledge Base ({builtInChunks.length + customChunks.length})
        </button>
      </div>

      {activeTab === "students" ? (
        <div className="mt-6 space-y-6">
          {/* Newly Created Student Credential Card */}
          {createdStudent && (
            <div className="rounded-2xl border border-secondary/40 bg-secondary-soft p-4">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="grid size-7 place-items-center rounded-full bg-secondary text-white">
                      <Check className="size-4" aria-hidden />
                    </span>
                    <h3 className="text-sm font-bold text-foreground">
                      Student Account Created &amp; Assigned to Class{" "}
                      {createdStudent.classGrade}
                    </h3>
                  </div>
                  <p className="mt-1 text-xs text-[#0b7a6e]">
                    Share these login credentials with{" "}
                    <strong>{createdStudent.name}</strong>. They can log in on the
                    Student sign-in screen right away.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2 text-xs">
                    <span className="rounded-lg bg-card px-2.5 py-1 font-medium">
                      Class: <strong>Class {createdStudent.classGrade}</strong>
                    </span>
                    {createdStudent.rollNumber && (
                      <span className="rounded-lg bg-card px-2.5 py-1 font-medium">
                        Roll No: <strong>{createdStudent.rollNumber}</strong>
                      </span>
                    )}
                    <span className="rounded-lg bg-card px-2.5 py-1 font-medium">
                      Username: <code>{createdStudent.username}</code>
                    </span>
                    <span className="rounded-lg bg-card px-2.5 py-1 font-medium">
                      Password: <code>{createdPasswordReceipt ?? "Set securely"}</code>
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => copyCredentials(createdStudent)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-card px-3 py-2 text-xs font-semibold text-foreground shadow-sm hover:bg-background"
                  >
                    {copiedId === createdStudent.id ? (
                      <>
                        <Check className="size-3.5 text-[#0b7a6e]" aria-hidden />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="size-3.5" aria-hidden />
                        Copy Credentials
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCreatedStudent(null)}
                    aria-label="Dismiss credential card"
                    className="rounded-lg p-1.5 text-muted hover:bg-card"
                  >
                    <X className="size-4" aria-hidden />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Add New Student Form Card */}
          <Card
            title="Add New Student & Assign Class (1–10)"
            action={
              <button
                type="button"
                onClick={() => setShowAddForm((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-primary-soft px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary hover:text-white"
              >
                {showAddForm ? (
                  <>
                    <X className="size-3.5" aria-hidden />
                    Collapse
                  </>
                ) : (
                  <>
                    <UserPlus className="size-3.5" aria-hidden />
                    Add Student
                  </>
                )}
              </button>
            }
          >
            {showAddForm ? (
              <form onSubmit={handleCreateStudent} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <label
                      htmlFor="stu-name"
                      className="mb-1 block text-xs font-semibold text-foreground"
                    >
                      Full Name *
                    </label>
                    <input
                      id="stu-name"
                      type="text"
                      value={newName}
                      onChange={(e) => handleNameChange(e.target.value)}
                      placeholder="e.g. Karthik Reddy"
                      className="min-h-10 w-full rounded-xl border border-line bg-background px-3 text-sm focus:border-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="stu-class"
                      className="mb-1 block text-xs font-semibold text-foreground"
                    >
                      Assign Class (1–10) *
                    </label>
                    <select
                      id="stu-class"
                      value={newClass}
                      onChange={(e) =>
                        handleClassChange(Number(e.target.value) as ClassGrade)
                      }
                      className="min-h-10 w-full rounded-xl border border-line bg-background px-3 text-sm focus:border-primary focus:outline-none"
                    >
                      {ALL_CLASSES.map((grade) => (
                        <option key={grade} value={grade}>
                          {classOptionLabel(grade)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="stu-roll"
                      className="mb-1 block text-xs font-semibold text-foreground"
                    >
                      Roll Number (Optional)
                    </label>
                    <input
                      id="stu-roll"
                      type="text"
                      value={effectiveRoll}
                      onChange={(e) => {
                        setRollTouched(true);
                        setNewRoll(e.target.value);
                      }}
                      placeholder="e.g. TS-03-04"
                      className="min-h-10 w-full rounded-xl border border-line bg-background px-3 text-sm focus:border-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="stu-username"
                      className="mb-1 block text-xs font-semibold text-foreground"
                    >
                      Login Username *
                    </label>
                    <input
                      id="stu-username"
                      type="text"
                      value={newUsername}
                      onChange={(e) => {
                        setUsernameTouched(true);
                        setNewUsername(e.target.value);
                        if (formError) setFormError(null);
                      }}
                      placeholder="e.g. karthik3"
                      className="min-h-10 w-full rounded-xl border border-line bg-background px-3 text-sm focus:border-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="stu-password"
                      className="mb-1 block text-xs font-semibold text-foreground"
                    >
                      Login Password *
                    </label>
                    <div className="flex gap-1.5">
                      <div className="relative flex-1">
                        <input
                          id="stu-password"
                          type={showNewPass ? "text" : "password"}
                          value={newPassword}
                          onChange={(e) => {
                            setNewPassword(e.target.value);
                            if (formError) setFormError(null);
                          }}
                          className="min-h-10 w-full rounded-xl border border-line bg-background pl-3 pr-9 text-sm focus:border-primary focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewPass((v) => !v)}
                          aria-label={
                            showNewPass ? "Hide password" : "Show password"
                          }
                          className="absolute right-1.5 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-lg text-muted hover:text-foreground"
                        >
                          {showNewPass ? (
                            <EyeOff className="size-3.5" aria-hidden />
                          ) : (
                            <Eye className="size-3.5" aria-hidden />
                          )}
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setNewPassword(generateStudentPassword());
                          setShowNewPass(true);
                        }}
                        title="Generate password"
                        className="inline-flex items-center gap-1 rounded-xl border border-line bg-background px-2.5 text-xs font-semibold text-foreground hover:bg-primary-soft hover:text-primary"
                      >
                        <RefreshCw className="size-3.5" aria-hidden />
                        Generate
                      </button>
                    </div>
                  </div>

                  <div className="flex items-end">
                    <button
                      type="submit"
                      className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary/90"
                    >
                      <Plus className="size-4" aria-hidden />
                      Create Student Account
                    </button>
                  </div>
                </div>

                {newClass !== 3 && newClass !== 6 && (
                  <p className="flex items-center gap-2 rounded-xl bg-primary-soft px-3 py-2 text-xs text-primary">
                    <Sparkles className="size-3.5 shrink-0" aria-hidden />
                    Class {newClass} students automatically get the aligned
                    Telangana SCERT track (
                    {newClass <= 4 ? "Class 3 Foundational" : "Class 6 Middle School"}
                    ) plus any Class {newClass} custom RAG chunks you add.
                  </p>
                )}

                {formError && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 rounded-xl bg-coral-soft px-3 py-2 text-xs font-medium text-danger"
                  >
                    <AlertCircle className="size-4 shrink-0" aria-hidden />
                    {formError}
                  </div>
                )}
              </form>
            ) : (
              <p className="text-sm text-muted">
                Click <strong>Add Student</strong> to enroll a new student in
                Classes 1–10 and generate their login credentials.
              </p>
            )}
          </Card>

          {/* Students List & Filter */}
          <Card
            title={`Enrolled Students (${filteredStudents.length})`}
            action={
              <Badge variant="info">
                <ShieldCheck className="mr-1 size-3" aria-hidden />
                Master Admin Only
              </Badge>
            }
          >
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted"
                  aria-hidden
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, username, or roll number…"
                  className="min-h-10 w-full rounded-xl border border-line bg-background pl-9 pr-3 text-sm focus:border-primary focus:outline-none"
                />
              </div>

              <select
                aria-label="Filter by class"
                value={classFilter}
                onChange={(e) => {
                  const v = e.target.value;
                  setClassFilter(v === "all" ? "all" : (Number(v) as ClassGrade));
                }}
                className="min-h-10 rounded-xl border border-line bg-background px-3 text-sm focus:border-primary focus:outline-none"
              >
                <option value="all">All Classes (1–10)</option>
                {ALL_CLASSES.map((g) => (
                  <option key={g} value={g}>
                    Class {g}
                  </option>
                ))}
              </select>
            </div>

            {filteredStudents.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-line p-8 text-center">
                <p className="font-semibold text-foreground">
                  No students match your filter
                </p>
                <p className="mt-1 text-sm text-muted">
                  Try clearing the search box or add a new student above.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredStudents.map((student) => {
                  const isEditing = editingId === student.id;
                  const isConfirmingDelete = confirmDeleteId === student.id;
                  const progress = progressMap[student.id];
                  const lessonsCompleted = progress?.completedLessons.length ?? 0;
                  const topicsPassed = progress
                    ? Object.values(progress.topics).filter(
                        (t) => t.assignmentPassed,
                      ).length
                    : 0;
                  const tone = toneClasses[student.tone];

                  if (isEditing) {
                    return (
                      <div
                        key={student.id}
                        className="rounded-2xl border border-primary/40 bg-primary-soft/40 p-4"
                      >
                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                          <div>
                            <label className="mb-1 block text-xs font-semibold">
                              Name
                            </label>
                            <input
                              type="text"
                              value={editName}
                              onChange={(e) => setEditName(e.target.value)}
                              className="min-h-9 w-full rounded-xl border border-line bg-card px-2.5 text-sm"
                            />
                          </div>
                          <div>
                            <label className="mb-1 block text-xs font-semibold">
                              Reassign Class
                            </label>
                            <select
                              value={editClass}
                              onChange={(e) =>
                                setEditClass(Number(e.target.value) as ClassGrade)
                              }
                              className="min-h-9 w-full rounded-xl border border-line bg-card px-2.5 text-sm"
                            >
                              {ALL_CLASSES.map((g) => (
                                <option key={g} value={g}>
                                  Class {g}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="mb-1 block text-xs font-semibold">
                              Roll Number
                            </label>
                            <input
                              type="text"
                              value={editRoll}
                              onChange={(e) => setEditRoll(e.target.value)}
                              className="min-h-9 w-full rounded-xl border border-line bg-card px-2.5 text-sm"
                            />
                          </div>
                          <div>
                            <label className="mb-1 block text-xs font-semibold">
                              Username
                            </label>
                            <input
                              type="text"
                              value={editUsername}
                              onChange={(e) => setEditUsername(e.target.value)}
                              className="min-h-9 w-full rounded-xl border border-line bg-card px-2.5 text-sm"
                            />
                          </div>
                          <div>
                            <label className="mb-1 block text-xs font-semibold">
                              Reset Password (optional)
                            </label>
                            <div className="flex gap-1">
                              <input
                                type="text"
                                value={editPassword}
                                onChange={(e) => setEditPassword(e.target.value)}
                                placeholder="Leave blank to keep current"
                                className="min-h-9 w-full rounded-xl border border-line bg-card px-2.5 text-sm"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  setEditPassword(generateStudentPassword())
                                }
                                title="Generate new password"
                                className="rounded-xl border border-line bg-card px-2 text-xs font-semibold hover:bg-background"
                              >
                                <RefreshCw className="size-3.5" aria-hidden />
                              </button>
                            </div>
                          </div>
                        </div>

                        {editError && (
                          <p className="mt-2 text-xs font-medium text-danger">
                            {editError}
                          </p>
                        )}

                        <div className="mt-3 flex flex-wrap justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingId(null);
                              setEditError(null);
                            }}
                            className="rounded-xl border border-line bg-card px-3 py-1.5 text-xs font-semibold text-muted hover:text-foreground"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={saveEdit}
                            className="inline-flex items-center gap-1 rounded-xl bg-primary px-3 py-1.5 text-xs font-semibold text-white hover:bg-primary/90"
                          >
                            <Check className="size-3.5" aria-hidden />
                            Save Changes
                          </button>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={student.id}
                      className="flex flex-col justify-between gap-4 rounded-2xl border border-line bg-background/60 p-4 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`grid size-11 shrink-0 place-items-center rounded-full text-sm font-bold ${tone.bg} ${tone.fg}`}
                        >
                          {student.initials}
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-semibold text-foreground">
                              {student.name}
                            </p>
                            <Badge variant="info">
                              Class {student.classGrade}
                            </Badge>
                            {(student.classGrade === 3 ||
                              student.classGrade === 6) && (
                              <Badge variant="success">SCERT Full</Badge>
                            )}
                            {student.rollNumber && (
                              <span className="text-xs text-muted">
                                Roll: {student.rollNumber}
                              </span>
                            )}
                          </div>

                          <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                            <span>
                              User:{" "}
                              <code className="font-semibold text-foreground">
                                {student.username}
                              </code>
                            </span>
                            <span>
                              Pass: <code className="font-semibold text-muted">hashed (scrypt)</code>
                            </span>
                            <span>
                              Lessons completed:{" "}
                              <strong className="text-foreground">
                                {lessonsCompleted}
                              </strong>
                              {topicsPassed > 0 && ` (${topicsPassed} topics)`}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => copyCredentials(student)}
                          className="inline-flex items-center gap-1 rounded-xl border border-line bg-card px-2.5 py-1.5 text-xs font-semibold text-foreground hover:bg-background"
                        >
                          {copiedId === student.id ? (
                            <>
                              <Check
                                className="size-3.5 text-[#0b7a6e]"
                                aria-hidden
                              />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="size-3.5" aria-hidden />
                              Copy
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => startEditing(student)}
                          className="inline-flex items-center gap-1 rounded-xl border border-line bg-card px-2.5 py-1.5 text-xs font-semibold text-primary hover:bg-primary-soft"
                        >
                          <Pencil className="size-3.5" aria-hidden />
                          Edit / Class
                        </button>

                        {isConfirmingDelete ? (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={async () => {
                                await deleteRagStudentApi(student.id);
                                setConfirmDeleteId(null);
                              }}
                              className="rounded-xl bg-danger px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-danger/90"
                            >
                              Confirm Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="rounded-xl border border-line bg-card px-2.5 py-1.5 text-xs font-semibold text-muted"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(student.id)}
                            aria-label={`Delete ${student.name}`}
                            className="inline-flex items-center gap-1 rounded-xl border border-line bg-card px-2.5 py-1.5 text-xs font-semibold text-danger hover:bg-coral-soft"
                          >
                            <Trash2 className="size-3.5" aria-hidden />
                            Delete
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </Card>
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          {/* Telangana SCERT Indexed Syllabus Overview */}
          <Card title="Indexed Telangana State SCERT Syllabus">
            <div className="grid gap-4 md:grid-cols-2">
              {[3, 6].map((grade) => {
                const subjects = allSyllabusSubjects.filter(
                  (s) => s.classGrade === grade,
                );
                const chunkCount = builtInChunks.filter(
                  (c) => c.classGrade === grade,
                ).length;
                return (
                  <div
                    key={grade}
                    className="rounded-2xl border border-line bg-background/70 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="grid size-8 place-items-center rounded-lg bg-primary-soft text-primary">
                          <Layers className="size-4" aria-hidden />
                        </span>
                        <div>
                          <h3 className="text-sm font-bold">
                            Class {grade} · Telangana SCERT
                          </h3>
                          <p className="text-xs text-muted">
                            {subjects.length} subjects · {chunkCount} indexed RAG
                            chunks
                          </p>
                        </div>
                      </div>
                      <Badge variant="success">Active</Badge>
                    </div>
                    <ul className="mt-3 space-y-1.5 text-xs">
                      {subjects.map((sub) => (
                        <li
                          key={sub.id}
                          className="flex items-center justify-between rounded-xl bg-card px-3 py-2"
                        >
                          <span className="font-medium text-foreground">
                            {sub.name.en} ({sub.textbookTitle})
                          </span>
                          <span className="text-muted">
                            {sub.lessons.length} lessons ·{" "}
                            {sub.lessons.reduce(
                              (acc, l) => acc + l.topics.length,
                              0,
                            )}{" "}
                            topics
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Add Custom RAG Syllabus Chunk */}
          <Card title="Add Custom Syllabus Chunk (Real-Time RAG Augmentation)">
            <form onSubmit={handleAddChunk} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label
                    htmlFor="rag-class"
                    className="mb-1 block text-xs font-semibold"
                  >
                    Class (1–10) *
                  </label>
                  <select
                    id="rag-class"
                    value={ragClass}
                    onChange={(e) =>
                      setRagClass(Number(e.target.value) as ClassGrade)
                    }
                    className="min-h-10 w-full rounded-xl border border-line bg-background px-3 text-sm focus:border-primary focus:outline-none"
                  >
                    {ALL_CLASSES.map((g) => (
                      <option key={g} value={g}>
                        Class {g}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="rag-subject"
                    className="mb-1 block text-xs font-semibold"
                  >
                    Subject *
                  </label>
                  <select
                    id="rag-subject"
                    value={ragSubjectPreset}
                    onChange={(e) => setRagSubjectPreset(e.target.value)}
                    className="min-h-10 w-full rounded-xl border border-line bg-background px-3 text-sm focus:border-primary focus:outline-none"
                  >
                    {SUBJECT_PRESETS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.label}
                      </option>
                    ))}
                    <option value="custom">Custom Subject…</option>
                  </select>
                </div>

                {ragSubjectPreset === "custom" && (
                  <div>
                    <label
                      htmlFor="rag-custom-sub"
                      className="mb-1 block text-xs font-semibold"
                    >
                      Custom Subject Name *
                    </label>
                    <input
                      id="rag-custom-sub"
                      type="text"
                      value={ragCustomSubject}
                      onChange={(e) => setRagCustomSubject(e.target.value)}
                      placeholder="e.g. Computer Science"
                      className="min-h-10 w-full rounded-xl border border-line bg-background px-3 text-sm focus:border-primary focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="rag-lesson-title"
                    className="mb-1 block text-xs font-semibold"
                  >
                    Lesson Title *
                  </label>
                  <input
                    id="rag-lesson-title"
                    type="text"
                    value={ragLessonTitle}
                    onChange={(e) => setRagLessonTitle(e.target.value)}
                    placeholder="e.g. Fractions & Decimals"
                    className="min-h-10 w-full rounded-xl border border-line bg-background px-3 text-sm focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="rag-topic-title"
                    className="mb-1 block text-xs font-semibold"
                  >
                    Topic Title *
                  </label>
                  <input
                    id="rag-topic-title"
                    type="text"
                    value={ragTopicTitle}
                    onChange={(e) => setRagTopicTitle(e.target.value)}
                    placeholder="e.g. Equivalent Fractions"
                    className="min-h-10 w-full rounded-xl border border-line bg-background px-3 text-sm focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="rag-lesson-order"
                    className="mb-1 block text-xs font-semibold"
                  >
                    Lesson Number
                  </label>
                  <input
                    id="rag-lesson-order"
                    type="number"
                    min={1}
                    max={30}
                    value={ragLessonOrder}
                    onChange={(e) =>
                      setRagLessonOrder(Number(e.target.value) || 1)
                    }
                    className="min-h-10 w-full rounded-xl border border-line bg-background px-3 text-sm focus:border-primary focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="rag-keywords"
                    className="mb-1 block text-xs font-semibold"
                  >
                    Retrieval Keywords (comma-separated)
                  </label>
                  <input
                    id="rag-keywords"
                    type="text"
                    value={ragKeywords}
                    onChange={(e) => setRagKeywords(e.target.value)}
                    placeholder="e.g. fractions, numerator, denominator, equal parts"
                    className="min-h-10 w-full rounded-xl border border-line bg-background px-3 text-sm focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="rag-content"
                  className="mb-1 block text-xs font-semibold"
                >
                  Textbook Explanation / RAG Content *
                </label>
                <textarea
                  id="rag-content"
                  rows={4}
                  value={ragContent}
                  onChange={(e) => setRagContent(e.target.value)}
                  placeholder="Write clear textbook-aligned explanation paragraphs that the AI teacher will retrieve and cite when teaching or answering student doubts…"
                  className="w-full rounded-xl border border-line bg-background p-3 text-sm focus:border-primary focus:outline-none"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="rag-keypoints"
                    className="mb-1 block text-xs font-semibold"
                  >
                    Key Points (Optional, one per line)
                  </label>
                  <textarea
                    id="rag-keypoints"
                    rows={2}
                    value={ragKeyPoints}
                    onChange={(e) => setRagKeyPoints(e.target.value)}
                    placeholder="Equivalent fractions represent the same value."
                    className="w-full rounded-xl border border-line bg-background p-2.5 text-sm focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="rag-examples"
                    className="mb-1 block text-xs font-semibold"
                  >
                    Examples (Optional, one per line)
                  </label>
                  <textarea
                    id="rag-examples"
                    rows={2}
                    value={ragExamples}
                    onChange={(e) => setRagExamples(e.target.value)}
                    placeholder="1/2 = 2/4 = 3/6"
                    className="w-full rounded-xl border border-line bg-background p-2.5 text-sm focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              {ragError && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-xl bg-coral-soft px-3 py-2 text-xs font-medium text-danger"
                >
                  <AlertCircle className="size-4 shrink-0" aria-hidden />
                  {ragError}
                </div>
              )}

              {ragNotice && (
                <div className="flex items-center gap-2 rounded-xl bg-secondary-soft px-3 py-2 text-xs font-medium text-[#0b7a6e]">
                  <Check className="size-4 shrink-0" aria-hidden />
                  {ragNotice}
                </div>
              )}

              <button
                type="submit"
                className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-white hover:bg-primary/90"
              >
                <Plus className="size-4" aria-hidden />
                Add Lesson to Curriculum Knowledge Base
              </button>
            </form>
          </Card>

          {/* Custom Modules List */}
          <Card title={`Custom Curriculum Modules (${customChunks.length})`}>
            {customChunks.length === 0 ? (
              <p className="text-sm text-muted">
                No custom curriculum modules added yet. Use the form above to add extra
                class-specific lessons or notes for any class (1–10).
              </p>
            ) : (
              <div className="space-y-3">
                {customChunks.map((chunk) => (
                  <div
                    key={chunk.id}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-line bg-background/60 p-4 sm:flex-row sm:items-start"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="info">Class {chunk.classGrade}</Badge>
                        <Badge variant="neutral">{chunk.subjectName}</Badge>
                        <span className="text-xs font-semibold text-foreground">
                          Lesson {chunk.lessonOrder}: {chunk.lessonTitle} →{" "}
                          {chunk.topicTitle}
                        </span>
                      </div>
                      <p className="mt-2 line-clamp-3 text-xs text-muted">
                        {chunk.text}
                      </p>
                      {chunk.keywords.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {chunk.keywords.map((kw) => (
                            <span
                              key={kw}
                              className="rounded-md bg-card px-2 py-0.5 text-[11px] font-medium text-muted"
                            >
                              #{kw}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteCustomRagChunk(chunk.id)}
                      className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-line bg-card px-2.5 py-1.5 text-xs font-semibold text-danger hover:bg-coral-soft"
                    >
                      <Trash2 className="size-3.5" aria-hidden />
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      )}
    </>
  );
}
