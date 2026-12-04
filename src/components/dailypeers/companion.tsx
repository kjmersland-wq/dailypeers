import { useEffect, useRef, useState } from "react";
import { Link } from "./locale-link";
import { useLanguage } from "./language";
import { BookOpen, CalendarDays, Check, Download, Flower2, Heart, Plus, Repeat2, Trash2, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Site } from "./site";
import { images } from "@/lib/dailypeers-images";
import { activityIdeas, emptyCompanion, emptyDay, localDateKey, restoreCompanion, toggleTask, type CompanionState, type DayPlan } from "@/lib/companion";

const storageKey = "dp-companion-v1";
type View = "today" | "activities" | "journal" | "routines";
const views = [
  { id: "today", label: "My day", icon: CalendarDays },
  { id: "activities", label: "Activities", icon: Flower2 },
  { id: "journal", label: "My journal", icon: BookOpen },
  { id: "routines", label: "My routines", icon: Repeat2 },
] as const;

export function Companion() {
  const { t, language, m } = useLanguage();
  const text = (value: string) => t(value, value);
  const [state, setState] = useState<CompanionState>(emptyCompanion);
  const [date, setDate] = useState("");
  const [ready, setReady] = useState(false);
  const [view, setView] = useState<View>("today");
  const [newTask, setNewTask] = useState("");
  const [newRoutine, setNewRoutine] = useState("");
  const [category, setCategory] = useState("All");
  const [message, setMessage] = useState("");
  const [storageError, setStorageError] = useState(false);
  const backupInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setDate(localDateKey(new Date()));
    try {
      setState(restoreCompanion(localStorage.getItem(storageKey)));
    } catch {
      setStorageError(true);
      setMessage(text("Your saved information could not be opened. Export any notes before closing this page."));
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready || storageError) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      setStorageError(true);
      setMessage(text("This browser cannot save your notes. You can still export them before closing the page."));
    }
  }, [state, ready, storageError]);

  const day = state.days[date] ?? emptyDay();
  const completed = day.tasks.filter((task) => task.completed).length;
  const updateDay = (update: (previous: DayPlan) => DayPlan) => {
    if (!date) return;
    setState((previous) => ({ ...previous, days: { ...previous.days, [date]: update(previous.days[date] ?? emptyDay()) } }));
  };
  const addTask = (title: string) => {
    const clean = title.trim();
    if (!clean || !ready) return;
    const id = crypto.randomUUID();
    updateDay((previous) => ({ ...previous, tasks: [...previous.tasks, { id, title: clean, completed: false }] }));
    setMessage(`${t("Added to your day", "Lagt til dagen din")}: ${clean}.`);
  };
  const exportBackup = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `dailypeers-${date}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    setMessage(text("Your DailyPeers backup has been downloaded."));
  };

  return (
    <Site>
      <section className="relative overflow-hidden border-b border-border bg-secondary">
        <img src={images.family} alt={m("familyHelpAlt")} loading="lazy" width={1200} height={912} className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="relative bg-background/90 py-8 sm:py-10">
          <div className="container">
            <p className="eyebrow"><Heart size={18} />{text("A little space for you")}</p>
            <h1 className="font-display text-4xl sm:text-5xl text-primary mt-2">DailyPeers</h1>
            <p className="mt-3 text-xl">{text("Your day, at your pace.")}</p>
          </div>
        </div>
      </section>

      <div className="container py-8 sm:py-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-2xl">{text("A few little things to look forward to.")}</h2>
            <p className="text-muted-foreground mt-2">{text("Your notes stay on this device.")}</p>
          </div>
          <label className="flex flex-wrap items-center gap-3">
            <span className="font-medium">{text("Your date")}</span>
            <input type="date" aria-label={text("Your date")} className="rounded-md border border-input bg-background px-3 py-2 min-h-11" value={date} disabled={!ready} onChange={(event) => { if (event.target.value) setDate(event.target.value); }} />
          </label>
        </div>

        <div role="tablist" aria-label={text("DailyPeers tools")} className="grid grid-cols-2 sm:flex gap-2 border-b border-border pb-4 mb-8">
          {views.map((item) => (
            <Button key={item.id} id={`tab-${item.id}`} role="tab" tabIndex={view === item.id ? 0 : -1} aria-selected={view === item.id} aria-controls="daily-content" variant={view === item.id ? "default" : "outline"} size="lg" onClick={() => { setView(item.id); setMessage(""); }} onKeyDown={(event) => {
              const index = views.findIndex((entry) => entry.id === item.id);
              const nextIndex = event.key === "ArrowRight" ? (index + 1) % views.length : event.key === "ArrowLeft" ? (index + views.length - 1) % views.length : event.key === "Home" ? 0 : event.key === "End" ? views.length - 1 : null;
              const next = nextIndex === null ? undefined : views[nextIndex];
              if (!next) return;
              event.preventDefault();
              setView(next.id);
              document.getElementById(`tab-${next.id}`)?.focus();
            }}>
              <item.icon /> {text(item.label)}
            </Button>
          ))}
        </div>

        {!ready ? <p role="status">{text("Opening your day…")}</p> : (
          <div id="daily-content" role="tabpanel" aria-labelledby={`tab-${view}`}>
            {view === "today" && (
              <div className="grid gap-10 lg:grid-cols-2">
                <section>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <h3 className="font-display text-2xl">{text("My little moments")}</h3>
                    <span className="text-muted-foreground">{completed} / {day.tasks.length} {t("complete", "ferdig")}</span>
                  </div>
                  <form className="flex flex-wrap gap-2 mb-4" onSubmit={(event) => { event.preventDefault(); addTask(newTask); setNewTask(""); }}>
                    <label className="w-full block mb-2" htmlFor="new-moment">{text("A moment to add")}</label>
                    <input id="new-moment" className="min-w-0 flex-1 rounded-md border border-input bg-background px-3 py-3" placeholder={text("Something you'd like to do")} value={newTask} onChange={(event) => setNewTask(event.target.value)} required maxLength={200} />
                    <Button type="submit" size="icon" className="size-12 shrink-0" aria-label={text("Add moment")} title={text("Add moment")}><Plus /></Button>
                  </form>
                  {day.tasks.length === 0 && <p className="py-5 text-muted-foreground">{text("A fresh page for your day.")}</p>}
                  <ul>
                    {day.tasks.map((task) => (
                      <li key={task.id} className="flex items-center gap-3 border-b border-border py-3">
                        <label className="flex flex-1 min-w-0 items-center gap-3 cursor-pointer min-h-11">
                          <input type="checkbox" checked={task.completed} onChange={() => updateDay((previous) => toggleTask(previous, task.id))} className="size-6 shrink-0 accent-primary" />
                          <span className={`break-words ${task.completed ? "line-through text-muted-foreground" : ""}`}>{task.title}</span>
                        </label>
                        <Button variant="ghost" size="icon" aria-label={`${text("Remove moment")}: ${task.title}`} title={text("Remove moment")} onClick={() => updateDay((previous) => ({ ...previous, tasks: previous.tasks.filter((item) => item.id !== task.id) }))}><Trash2 /></Button>
                      </li>
                    ))}
                  </ul>
                  <Button variant="link" className="mt-4" onClick={() => setView("activities")}><Flower2 />{text("Find a little inspiration")}</Button>
                </section>
                <section>
                  <h3 className="font-display text-2xl mb-4">{text("A thought to keep")}</h3>
                  <label className="block mb-2" htmlFor="daily-note">{text("Your journal for the selected date")}</label>
                  <textarea id="daily-note" className="w-full min-h-48 rounded-md border border-input bg-background px-4 py-3 text-lg leading-relaxed" placeholder={text("Something you enjoyed, a memory, or a thought\u2026")} value={day.note} onChange={(event) => { const note = event.target.value; updateDay((previous) => ({ ...previous, note })); }} />
                  <p className="text-sm text-muted-foreground mt-3">{text(storageError ? "Not saved — please export before closing." : "Saved on this device. Not shared or synced to your account.")}</p>
                </section>
              </div>
            )}

            {view === "activities" && (
              <section>
                <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
                  <h3 className="font-display text-2xl">{text("A little inspiration")}</h3>
                  <label className="flex items-center gap-3">{text("Category")}
                    <select aria-label={text("Activity category")} className="rounded-md border border-input bg-background px-3 py-2 min-h-11" value={category} onChange={(event) => setCategory(event.target.value)}>
                      {["All", "Movement", "Connection", "At home", "Reflection"].map((value) => <option key={value} value={value}>{text(value)}</option>)}
                    </select>
                  </label>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {activityIdeas.filter((idea) => category === "All" || idea.category === category).map((idea) => (
                    <article key={idea.id} className="border border-border rounded-md bg-card p-5 flex flex-col">
                      <p className="text-sm text-muted-foreground">{text(idea.category)} · {text(idea.minutes)}</p>
                      <h4 className="font-display text-xl mt-3">{text(idea.title)}</h4>
                      <p className="mt-3 mb-5 flex-1">{text(idea.description)}</p>
                      <Button variant="outline" onClick={() => addTask(text(idea.title))}><Plus />{text("Add to my day")}</Button>
                    </article>
                  ))}
                </div>
                <p className="text-muted-foreground mt-6">{text("Everyday ideas, not medical advice. Choose only what feels safe and comfortable for you.")}</p>
              </section>
            )}

            {view === "journal" && (
              <section className="max-w-3xl">
                <h3 className="font-display text-2xl mb-5">{text("My journal")}</h3>
                {Object.entries(state.days).filter(([, entry]) => entry.note.trim()).sort(([a], [b]) => b.localeCompare(a)).length === 0 && <p className="text-muted-foreground">{text("Your memories will have a home here.")}</p>}
                {Object.entries(state.days).filter(([, entry]) => entry.note.trim()).sort(([a], [b]) => b.localeCompare(a)).map(([entryDate, entry]) => (
                  <article key={entryDate} className="border-b border-border py-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h4 className="font-medium">{new Date(`${entryDate}T12:00:00`).toLocaleDateString(language, { day: "numeric", month: "long", year: "numeric" })}</h4>
                      <Button variant="outline" size="sm" onClick={() => { setDate(entryDate); setView("today"); }}>{text("Open this day")}</Button>
                    </div>
                    <p className="whitespace-pre-wrap break-words mt-4">{entry.note}</p>
                  </article>
                ))}
              </section>
            )}

            {view === "routines" && (
              <section className="max-w-3xl">
                <h3 className="font-display text-2xl mb-5">{text("The little things I like to repeat")}</h3>
                <form className="flex flex-wrap gap-2 mb-4" onSubmit={(event) => {
                  event.preventDefault();
                  const routine = newRoutine.trim();
                  if (!routine) return;
                  setState((previous) => ({ ...previous, routines: [...new Set([...previous.routines, routine])] }));
                  setNewRoutine("");
                }}>
                  <label htmlFor="new-routine" className="w-full block mb-2">{text("New routine")}</label>
                  <input id="new-routine" value={newRoutine} onChange={(event) => setNewRoutine(event.target.value)} className="min-w-0 flex-1 rounded-md border border-input bg-background px-3 py-3" placeholder={text("A favourite daily routine")} maxLength={200} required />
                  <Button type="submit" size="icon" className="size-12 shrink-0" aria-label={text("Add routine")} title={text("Add routine")}><Plus /></Button>
                </form>
                {state.routines.length === 0 && <p className="text-muted-foreground py-5">{text("A little rhythm, chosen by you.")}</p>}
                {state.routines.map((routine) => (
                  <div key={routine} className="flex items-center justify-between gap-3 py-3 border-b border-border">
                    <p className="break-words min-w-0">{routine}</p>
                    <div className="flex gap-2 shrink-0">
                      <Button variant="outline" size="icon" aria-label={`${text("Add to my day")}: ${routine}`} title={text("Add to my day")} onClick={() => addTask(routine)}><Plus /></Button>
                      <Button variant="ghost" size="icon" aria-label={`${text("Remove routine")}: ${routine}`} title={text("Remove routine")} onClick={() => setState((previous) => ({ ...previous, routines: previous.routines.filter((item) => item !== routine) }))}><Trash2 /></Button>
                    </div>
                  </div>
                ))}
              </section>
            )}
          </div>
        )}

        <p role="status" className="text-primary min-h-7 mt-5">{message}</p>
        <div className="border-t border-border mt-6 pt-5 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground"><Check className="inline size-4 mr-1" /> {text(storageError ? "Browser storage unavailable" : "Private to this browser")} · <Link to="/privacy" className="underline">{text("Privacy")}</Link></p>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" disabled={!ready} aria-label={text("Export my DailyPeers backup")} title={text("Export backup")} onClick={exportBackup}><Download /></Button>
            <Button variant="outline" size="icon" disabled={!ready} aria-label={text("Import a DailyPeers backup")} title={text("Import backup")} onClick={() => backupInput.current?.click()}><Upload /></Button>
            <Button variant="ghost" size="icon" disabled={!ready} aria-label={text("Delete all notes and routines from this device")} title={text("Delete local notes")} onClick={() => {
              if (!window.confirm(text("Delete all DailyPeers notes, moments and routines on this device? Export a backup first if you want to keep them."))) return;
              try { localStorage.removeItem(storageKey); } catch { setMessage(text("This browser could not clear saved notes. Please use your browser's site-data settings.")); return; }
              setStorageError(false);
              setState(emptyCompanion());
              setMessage(text("Your DailyPeers notes on this device have been deleted."));
            }}><Trash2 /></Button>
          </div>
          <input type="file" accept="application/json,.json" className="hidden" ref={backupInput} onChange={async (event) => {
            const input = event.currentTarget;
            const file = input.files?.[0];
            if (!file) return;
            try {
              const imported = restoreCompanion(await file.text());
              if (Object.keys(state.days).length || state.routines.length) {
                if (!window.confirm(text("Replace your current notes and routines with this backup?"))) return;
              }
              setState(imported);
              setStorageError(false);
              setMessage(text("Your backup has been restored."));
            } catch (error) {
              setMessage(text(error instanceof Error ? error.message : "This backup could not be opened. Your current notes are unchanged."));
            } finally {
              input.value = "";
            }
          }} />
        </div>
      </div>
    </Site>
  );
}