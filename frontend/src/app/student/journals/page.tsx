"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Calendar,
  Filter,
  PenLine,
  Plus,
  Search,
  Sparkles,
  Star,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { useLanguage } from "@/lib/language";
import { useStudent } from "@/lib/student";

interface JournalEntry {
  id: string;
  title: string;
  subject: string;
  date: string;
  content: string;
  takeaway: string;
  starred: boolean;
  mood: "curious" | "excited" | "focused" | "proud";
}

const INITIAL_JOURNAL_ENTRIES: Record<number, JournalEntry[]> = {
  3: [
    {
      id: "j-3-1",
      title: "How I Solved 3-Digit Addition with Carrying",
      subject: "Mathematics",
      date: "Today",
      content:
        "Vidya Ma'am explained vertical column addition today. When the ones column adds up to more than 10, the extra ten hops over into the tens column! For 48 + 37: 8 + 7 is 15, so 5 stays below and 1 joins the tens.",
      takeaway: "Always start adding from the right (Ones place) and carry over to the Tens!",
      starred: true,
      mood: "proud",
    },
    {
      id: "j-3-2",
      title: "Why Our Village Cheruvu is Important",
      subject: "Environmental Studies",
      date: "Yesterday",
      content:
        "In our EVS lesson, we studied how rainwater collects in cheruvus across Telangana. Grandfather says our cheruvu has been giving water to farm fields for over fifty years. We must never throw plastic in the tank.",
      takeaway: "Clean cheruvus protect birds, cattle, and farm water for everyone.",
      starred: true,
      mood: "curious",
    },
    {
      id: "j-3-3",
      title: "Tenali Rama's Clever Trick",
      subject: "English",
      date: "3 days ago",
      content:
        "I read the story of Tenali Rama and the Thieves in our textbook. Instead of fighting the thieves, Rama tricked them into watering his mango garden all night by dropping a heavy box into the well!",
      takeaway: "Wisdom and presence of mind can solve problems without anger.",
      starred: false,
      mood: "excited",
    },
  ],
  6: [
    {
      id: "j-6-1",
      title: "Understanding Rectangle Perimeter vs Area",
      subject: "Mathematics",
      date: "Today",
      content:
        "Guru Sir demonstrated rectangles on the interactive whiteboard. Perimeter is walking around the outer boundary (2 × [length + height]). Area is counting all the unit square tiles inside (length × height). For our classroom board: 8 × 5 = 40 cm²!",
      takeaway: "Perimeter is measured in cm, but Area is always measured in square units (cm²)!",
      starred: true,
      mood: "focused",
    },
    {
      id: "j-6-2",
      title: "Dissolving Salt in Water (Homogeneous Mixture)",
      subject: "General Science",
      date: "Yesterday",
      content:
        "In Science, we watched the visual simulation of solute and solvent. Solid salt crystals dissolve completely into water molecules to form a uniform solution. We can recover the salt by evaporating the water with heat.",
      takeaway: "Solute + Solvent = Solution. Evaporation separates dissolved solids.",
      starred: true,
      mood: "curious",
    },
    {
      id: "j-6-3",
      title: "How Gram Panchayats Empower Villages",
      subject: "Social Studies",
      date: "4 days ago",
      content:
        "Studied local governance and the Gram Sabha in Telangana. Villagers meet together to discuss drinking water, roads, streetlights, and sanitation. The Sarpanch and Ward Members are elected democratically.",
      takeaway: "Democracy starts in our own village community through shared responsibility.",
      starred: false,
      mood: "proud",
    },
  ],
};

export default function StudentJournalsPage() {
  const { lang } = useLanguage();
  const student = useStudent();
  const classGrade = student.grade === 6 ? 6 : 3;

  const storageKey = `edusphere.journals.student.${student.id}`;

  const [entries, setEntries] = useState<JournalEntry[]>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem(storageKey);
        if (saved) return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return INITIAL_JOURNAL_ENTRIES[classGrade] || INITIAL_JOURNAL_ENTRIES[3];
  });

  const [selectedSubject, setSelectedSubject] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showNewModal, setShowNewModal] = useState(false);

  // Form states
  const [newTitle, setNewTitle] = useState("");
  const [newSubject, setNewSubject] = useState(classGrade === 6 ? "Mathematics" : "Environmental Studies");
  const [newContent, setNewContent] = useState("");
  const [newTakeaway, setNewTakeaway] = useState("");
  const [newMood, setNewMood] = useState<JournalEntry["mood"]>("curious");

  const saveEntries = (updated: JournalEntry[]) => {
    setEntries(updated);
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(storageKey, JSON.stringify(updated));
      } catch {
        // ignore
      }
    }
  };

  useEffect(() => {
    let active = true;
    void (async () => {
      try {
        const res = await fetch(`/api/students?studentId=${encodeURIComponent(student.id)}`, {
          cache: "no-store",
        });
        if (!res.ok || !active) return;
        const data = (await res.json()) as {
          journals?: Array<{
            id: string;
            title: string;
            subject: string;
            content: string;
            takeaway: string;
            mood: JournalEntry["mood"];
            starred: boolean;
            createdAt: string;
          }>;
        };
        if (Array.isArray(data.journals) && data.journals.length > 0) {
          const mapped: JournalEntry[] = data.journals.map((j) => ({
            id: j.id,
            title: j.title,
            subject: j.subject,
            date: j.createdAt.slice(0, 10),
            content: j.content,
            takeaway: j.takeaway,
            starred: j.starred,
            mood: j.mood,
          }));
          setEntries(mapped);
        }
      } catch {
        // keep initial/cached entries
      }
    })();
    return () => {
      active = false;
    };
  }, [student.id]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const optimistic: JournalEntry = {
      id: `j-${Date.now()}`,
      title: newTitle.trim(),
      subject: newSubject,
      date: "Just now",
      content: newContent.trim(),
      takeaway: newTakeaway.trim() || "Studied key lesson concepts today.",
      starred: false,
      mood: newMood,
    };

    saveEntries([optimistic, ...entries]);
    setNewTitle("");
    setNewContent("");
    setNewTakeaway("");
    setShowNewModal(false);

    try {
      const res = await fetch("/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "create-journal",
          studentId: student.id,
          title: optimistic.title,
          subject: optimistic.subject,
          content: optimistic.content,
          takeaway: optimistic.takeaway,
          mood: optimistic.mood,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          journals?: Array<{
            id: string;
            title: string;
            subject: string;
            content: string;
            takeaway: string;
            mood: JournalEntry["mood"];
            starred: boolean;
            createdAt: string;
          }>;
        };
        if (Array.isArray(data.journals)) {
          saveEntries(
            data.journals.map((j) => ({
              id: j.id,
              title: j.title,
              subject: j.subject,
              date: j.createdAt.slice(0, 10),
              content: j.content,
              takeaway: j.takeaway,
              starred: j.starred,
              mood: j.mood,
            })),
          );
        }
      }
    } catch {
      // already stored optimistically
    }
  };

  const handleToggleStar = async (id: string) => {
    const target = entries.find((item) => item.id === id);
    const nextStarred = !target?.starred;
    saveEntries(
      entries.map((item) => (item.id === id ? { ...item, starred: nextStarred } : item)),
    );
    try {
      await fetch("/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "toggle-journal-star",
          studentId: student.id,
          journalId: id,
          starred: nextStarred,
        }),
      });
    } catch {
      // ignore
    }
  };

  const handleDelete = async (id: string) => {
    saveEntries(entries.filter((item) => item.id !== id));
    try {
      await fetch("/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "delete-journal",
          studentId: student.id,
          journalId: id,
        }),
      });
    } catch {
      // ignore
    }
  };

  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return entries.filter((item) => {
      if (selectedSubject !== "all" && item.subject !== selectedSubject) return false;
      if (q && !item.title.toLowerCase().includes(q) && !item.content.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [entries, selectedSubject, searchQuery]);

  const subjects = useMemo(() => {
    const list = Array.from(new Set(entries.map((e) => e.subject)));
    return ["all", ...list];
  }, [entries]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <PageHeader
            title={lang === "te" ? "నా డైరీ & లెర్నింగ్ నోట్స్" : "My Learning Journal & Notes"}
            subtitle={
              lang === "te"
                ? `${student.name} (${classGrade}వ తరగతి) - ప్రతిరోజు నేర్చుకున్న అంశాలు మరియు నోట్స్`
                : `${student.name} (Class ${classGrade}) • Daily thoughts, lesson reflections, and AI teacher notes`
            }
          />
        </div>

        <button
          type="button"
          onClick={() => setShowNewModal(true)}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-teal-700 active:scale-95"
        >
          <Plus className="h-4 w-4" />
          {lang === "te" ? "కొత్త నోట్ రాయండి" : "Write New Journal Entry"}
        </button>
      </div>

      {/* Filter and Search Bar */}
      <Card className="p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === "te" ? "నోట్స్ లేదా సబ్జెక్ట్ వెతకండి..." : "Search journal entries or topics..."}
              className="w-full rounded-xl border border-line bg-background pl-9 pr-4 py-2 text-xs sm:text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
            <Filter className="h-4 w-4 text-muted shrink-0" />
            {subjects.map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSelectedSubject(sub)}
                className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  selectedSubject === sub
                    ? "bg-teal-600 text-white shadow-xs"
                    : "bg-background border border-line text-muted hover:text-foreground"
                }`}
              >
                {sub === "all" ? (lang === "te" ? "అన్నీ" : "All Subjects") : sub}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Journal Entries Grid */}
      {filtered.length === 0 ? (
        <Card className="flex min-h-[220px] flex-col items-center justify-center p-8 text-center">
          <BookOpen className="h-10 w-10 text-muted/60 mb-2" />
          <h3 className="text-base font-bold text-foreground">
            {lang === "te" ? "ఎటువంటి నోట్స్ కనిపించలేదు" : "No Journal Entries Found"}
          </h3>
          <p className="mt-1 text-xs text-muted max-w-sm">
            {lang === "te"
              ? "పైనున్న 'కొత్త నోట్ రాయండి' బటన్ క్లిక్ చేసి ఈరోజు నేర్చుకున్న అంశాలను రాసుకోండి."
              : "Click 'Write New Journal Entry' to write down what you learned with the AI teacher today."}
          </p>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <Card
              key={item.id}
              className="group flex flex-col justify-between p-5 transition-shadow hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <Badge variant="info">{item.subject}</Badge>
                  <div className="flex items-center gap-1.5">
                    <span className="flex items-center gap-1 text-[11px] text-muted">
                      <Calendar className="h-3 w-3" />
                      {item.date}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleToggleStar(item.id)}
                      className="p-1 text-amber-400 hover:scale-110 transition-transform"
                      title={item.starred ? "Starred note" : "Star this note"}
                    >
                      <Star className={`h-4 w-4 ${item.starred ? "fill-amber-400" : ""}`} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      className="p-1 text-slate-400 hover:text-red-500 transition-colors"
                      title="Delete entry"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <h3 className="text-sm font-bold leading-snug text-foreground">
                  {item.title}
                </h3>

                <p className="mt-2 line-clamp-4 text-xs leading-relaxed text-muted">
                  {item.content}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-line/60">
                <div className="flex items-start gap-1.5 rounded-lg bg-teal-500/10 p-2 text-[11px] font-semibold text-teal-900 dark:text-teal-200">
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-teal-600 mt-0.5" />
                  <span className="line-clamp-2">Takeaway: {item.takeaway}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* New Journal Entry Modal Dialog */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl border border-line bg-card p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <h2 className="flex items-center gap-2 text-base font-bold text-foreground">
                <PenLine className="h-5 w-5 text-teal-600" />
                {lang === "te" ? "కొత్త లెర్నింగ్ డైరీ నోట్" : "New Learning Journal Entry"}
              </h2>
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                className="rounded-lg p-1 text-muted hover:bg-background hover:text-foreground"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreate} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-bold text-foreground mb-1">
                  Lesson Topic / Title
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g., Finding the Area of Our School Ground"
                  className="w-full rounded-xl border border-line bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-foreground mb-1">Subject</label>
                  <select
                    value={newSubject}
                    onChange={(e) => setNewSubject(e.target.value)}
                    className="w-full rounded-xl border border-line bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-teal-500"
                  >
                    <option value="Mathematics">Mathematics</option>
                    <option value="General Science">General Science</option>
                    <option value="Environmental Studies">Environmental Studies</option>
                    <option value="Social Studies">Social Studies</option>
                    <option value="English">English</option>
                    <option value="Telugu">Telugu</option>
                    <option value="Hindi">Hindi</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-foreground mb-1">Learning Mood</label>
                  <select
                    value={newMood}
                    onChange={(e) => setNewMood(e.target.value as JournalEntry["mood"])}
                    className="w-full rounded-xl border border-line bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-teal-500"
                  >
                    <option value="curious">🤔 Curious</option>
                    <option value="proud">⭐ Proud</option>
                    <option value="excited">🎉 Excited</option>
                    <option value="focused">🎯 Focused</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-foreground mb-1">
                  What did the Virtual Teacher explain today?
                </label>
                <textarea
                  required
                  rows={4}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Write your reflection in simple words..."
                  className="w-full rounded-xl border border-line bg-background p-3 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-foreground mb-1">
                  Key Takeaway / Formula to Remember
                </label>
                <input
                  type="text"
                  value={newTakeaway}
                  onChange={(e) => setNewTakeaway(e.target.value)}
                  placeholder="e.g., Area of Rectangle = Length × Height"
                  className="w-full rounded-xl border border-line bg-background px-3 py-2 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-line">
                <button
                  type="button"
                  onClick={() => setShowNewModal(false)}
                  className="rounded-xl px-4 py-2 text-xs font-semibold text-muted hover:bg-background"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-teal-600 px-5 py-2 text-xs font-bold text-white shadow-sm hover:bg-teal-700"
                >
                  Save Journal Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
