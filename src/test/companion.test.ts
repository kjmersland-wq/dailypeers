import { describe, expect, it } from "vitest";
import { emptyCompanion, localDateKey, restoreCompanion, toggleTask } from "@/lib/companion";

describe("DailyPeers digital companion", () => {
  it("restores a saved day, its journal and daily routines", () => {
    const state = { days: { "2026-12-04": { tasks: [{ id: "walk", title: "Walk in the garden", completed: true }], note: "A lovely morning." } }, routines: ["Read a few pages"] };
    expect(restoreCompanion(JSON.stringify(state))).toEqual(state);
  });
  it("starts with no invented personal entries", () => expect(restoreCompanion(null)).toEqual(emptyCompanion()));
  it("rejects invalid backups rather than losing existing notes", () => expect(() => restoreCompanion('{"days":{},"routines":[123]}')).toThrow());
  it("toggles only the chosen activity and preserves the journal", () => {
    const day = { note: "Keep this memory", tasks: [{ id: "a", title: "Read", completed: false }, { id: "b", title: "Garden", completed: false }] };
    expect(toggleTask(day, "a")).toEqual({ note: "Keep this memory", tasks: [{ id: "a", title: "Read", completed: true }, { id: "b", title: "Garden", completed: false }] });
    expect(toggleTask(toggleTask(day, "a"), "a")).toEqual(day);
  });
  it("uses the local calendar date, not the UTC day", () => expect(localDateKey(new Date(2026, 11, 4, 0, 1))).toBe("2026-12-04"));
});