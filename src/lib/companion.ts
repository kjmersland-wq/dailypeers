export type DailyTask = { id: string; title: string; completed: boolean };
export type DayPlan = { tasks: DailyTask[]; note: string };
export type CompanionState = { days: Record<string, DayPlan>; routines: string[] };
export const emptyCompanion = (): CompanionState => ({ days: {}, routines: [] });
export const emptyDay = (): DayPlan => ({ tasks: [], note: "" });
export const localDateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

export function restoreCompanion(raw: string | null): CompanionState {
  if (!raw) return emptyCompanion();
  const parsed: unknown = JSON.parse(raw);
  if (!isRecord(parsed) || !isRecord(parsed["days"]) || !Array.isArray(parsed["routines"])) {
    throw new Error("This file is not a DailyPeers backup.");
  }
  const days: Record<string, DayPlan> = {};
  for (const [date, value] of Object.entries(parsed["days"])) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !isRecord(value) || !Array.isArray(value["tasks"]) || typeof value["note"] !== "string") {
      throw new Error("The daily notes in this backup could not be read.");
    }
    const tasks: DailyTask[] = [];
    const ids = new Set<string>();
    for (const task of value["tasks"] as unknown[]) {
      if (!isRecord(task) || typeof task["id"] !== "string" || typeof task["title"] !== "string" || typeof task["completed"] !== "boolean" || ids.has(task["id"])) {
        throw new Error("The activities in this backup could not be read.");
      }
      ids.add(task["id"]);
      tasks.push({ id: task["id"], title: task["title"], completed: task["completed"] });
    }
    days[date] = { tasks, note: value["note"] };
  }
  if (!parsed["routines"].every((value: unknown) => typeof value === "string")) {
    throw new Error("The routines in this backup could not be read.");
  }
  return { days, routines: [...new Set(parsed["routines"] as string[])] };
}

export function toggleTask(day: DayPlan, id: string): DayPlan {
  return { ...day, tasks: day.tasks.map((task) => task.id === id ? { ...task, completed: !task.completed } : task) };
}

export const activityIdeas = [
  { id: "conversation", title: "A thought for your next call", category: "Connection", minutes: "5 minutes", description: "Choose a favourite memory, song or small moment to share during a friendly phone conversation." },
  { id: "hello", title: "A hello to someone you know", category: "Connection", minutes: "A few minutes", description: "Phone a friend or family member if you feel like a chat. A small hello can be enough." },
  { id: "garden", title: "Something green", category: "At home", minutes: "10 minutes", description: "Water a plant, notice a new leaf, or enjoy the view from your window." },
  { id: "music", title: "A favourite song", category: "At home", minutes: "5 minutes", description: "Put on a song you love and give yourself a moment to listen." },
  { id: "memory", title: "A memory worth keeping", category: "Reflection", minutes: "10 minutes", description: "Write a few lines about a place, person or moment that makes you smile." },
  { id: "book", title: "A few good pages", category: "At home", minutes: "15 minutes", description: "Make a cup of something nice and enjoy a book, poem or newspaper." },
  { id: "stretch", title: "A comfortable stretch", category: "Movement", minutes: "5 minutes", description: "If comfortable for you, gently move your shoulders or hands. Stop if anything feels painful." },
  { id: "gratitude", title: "One good thing", category: "Reflection", minutes: "5 minutes", description: "Notice one small thing you appreciated today and keep it in your journal." },
] as const;