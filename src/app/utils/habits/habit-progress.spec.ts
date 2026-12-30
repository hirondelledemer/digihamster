import { addDays, subDays } from "date-fns";
import { generateHabit } from "../mocks/habit";
import { HabitLog } from "../types/habit";
import { getHabitWindow, getLifeAspectWindow } from "./habit-progress";

const AT = new Date("2026-03-20T12:00:00.000Z");

const log = (date: Date, completed = true): HabitLog => ({
  id: date.valueOf(),
  habit_id: 1,
  log_date: date.toISOString(),
  completed,
  created_at: date.toISOString(),
});

const habitWith = (logs: HabitLog[], times_per_month = 4) =>
  generateHabit(1, { logs, times_per_month });

describe("getHabitWindow", () => {
  it("counts only completed logs inside the look-back window", () => {
    const habit = habitWith([
      log(subDays(AT, 2)),
      log(subDays(AT, 10)),
      log(subDays(AT, 40)), // older than the window
      log(subDays(AT, 3), false), // logged but not completed
    ]);

    expect(getHabitWindow({ habit, at: AT }).done).toBe(2);
  });

  it("does not let a scheduled occurrence inflate `done`", () => {
    const habit = habitWith([log(subDays(AT, 2))]);

    const window = getHabitWindow({
      habit,
      scheduled: [addDays(AT, 1), addDays(AT, 3)],
      at: AT,
    });

    expect(window.done).toBe(1);
    expect(window.committed).toBe(2);
    expect(window.donePercent).toBe(25);
    expect(window.coveredPercent).toBe(75);
  });

  it("ignores occurrences scheduled beyond the look-ahead horizon", () => {
    const habit = habitWith([]);

    const window = getHabitWindow({
      habit,
      scheduled: [addDays(AT, 3), addDays(AT, 30)],
      at: AT,
      lookAheadDays: 7,
    });

    expect(window.committed).toBe(1);
  });

  it("does not count an occurrence that is already logged as done", () => {
    const sameDay = addDays(AT, 1);
    const habit = habitWith([log(sameDay)]);

    const window = getHabitWindow({ habit, scheduled: [sameDay], at: AT });

    expect(window.committed).toBe(0);
  });

  describe("status", () => {
    it("is `drifting` when behind with nothing scheduled", () => {
      const window = getHabitWindow({ habit: habitWith([]), at: AT });

      expect(window.status).toBe("drifting");
      expect(window.gap).toBe(4);
    });

    it("is `at_risk` when the plan helps but does not close the gap", () => {
      const window = getHabitWindow({
        habit: habitWith([]),
        scheduled: [addDays(AT, 1)],
        at: AT,
      });

      expect(window.status).toBe("at_risk");
      expect(window.gap).toBe(3);
    });

    it("is `covered` when the plan closes the gap", () => {
      const window = getHabitWindow({
        habit: habitWith([log(subDays(AT, 1)), log(subDays(AT, 5))]),
        scheduled: [addDays(AT, 1), addDays(AT, 2)],
        at: AT,
      });

      expect(window.status).toBe("covered");
      expect(window.gap).toBe(0);
      expect(window.donePercent).toBe(50);
    });

    it("is `on_track` once the target is actually met", () => {
      const window = getHabitWindow({
        habit: habitWith([
          log(subDays(AT, 1)),
          log(subDays(AT, 5)),
          log(subDays(AT, 9)),
          log(subDays(AT, 13)),
        ]),
        at: AT,
      });

      expect(window.status).toBe("on_track");
      expect(window.donePercent).toBe(100);
    });
  });

  it("does not divide by a zero target", () => {
    const window = getHabitWindow({ habit: habitWith([], 0), at: AT });

    expect(window.donePercent).toBe(0);
    expect(window.coveredPercent).toBe(0);
  });
});

describe("getLifeAspectWindow", () => {
  const scheduledByHabit = (entries: [number, Date[]][]) => new Map(entries);

  it("adds the habits of the aspect up", () => {
    const habits = [
      generateHabit(1, { logs: [log(subDays(AT, 1))], times_per_month: 4 }),
      generateHabit(2, { logs: [log(subDays(AT, 2))], times_per_month: 6 }),
    ];

    const window = getLifeAspectWindow({
      habits,
      scheduledByHabit: scheduledByHabit([[2, [addDays(AT, 1)]]]),
      at: AT,
    });

    expect(window.target).toBe(10);
    expect(window.done).toBe(2);
    expect(window.committed).toBe(1);
    expect(window.gap).toBe(7);
  });

  it("does not let an over-performed habit carry a neglected one", () => {
    const habits = [
      generateHabit(1, {
        // twice its own target
        logs: [
          log(subDays(AT, 1)),
          log(subDays(AT, 2)),
          log(subDays(AT, 3)),
          log(subDays(AT, 4)),
          log(subDays(AT, 5)),
          log(subDays(AT, 6)),
          log(subDays(AT, 7)),
          log(subDays(AT, 8)),
        ],
        times_per_month: 4,
      }),
      generateHabit(2, { logs: [], times_per_month: 4 }),
    ];

    const window = getLifeAspectWindow({
      habits,
      scheduledByHabit: new Map(),
      at: AT,
    });

    expect(window.done).toBe(4);
    expect(window.donePercent).toBe(50);
    expect(window.status).toBe("drifting");
  });

  it("does not count a session beyond what its own habit still needs", () => {
    const habits = [
      generateHabit(1, {
        logs: [log(subDays(AT, 1)), log(subDays(AT, 2))],
        times_per_month: 2,
      }),
    ];

    const window = getLifeAspectWindow({
      habits,
      // already met the target, so this session adds nothing
      scheduledByHabit: scheduledByHabit([[1, [addDays(AT, 1)]]]),
      at: AT,
    });

    expect(window.committed).toBe(0);
    expect(window.status).toBe("on_track");
  });

  it("is `at_risk` when the plan helps but one habit is still short", () => {
    const habits = [
      generateHabit(1, {
        logs: [log(subDays(AT, 1)), log(subDays(AT, 2))],
        times_per_month: 2,
      }),
      generateHabit(2, { logs: [], times_per_month: 4 }),
    ];

    const window = getLifeAspectWindow({
      habits,
      scheduledByHabit: scheduledByHabit([[2, [addDays(AT, 1)]]]),
      at: AT,
    });

    expect(window.status).toBe("at_risk");
    expect(window.gap).toBe(3);
  });

  it("is `covered` when the plan closes the gap across habits", () => {
    const habits = [
      generateHabit(1, { logs: [log(subDays(AT, 1))], times_per_month: 2 }),
      generateHabit(2, { logs: [], times_per_month: 2 }),
    ];

    const window = getLifeAspectWindow({
      habits,
      scheduledByHabit: scheduledByHabit([
        [1, [addDays(AT, 1)]],
        [2, [addDays(AT, 2), addDays(AT, 3)]],
      ]),
      at: AT,
    });

    expect(window.status).toBe("covered");
    expect(window.gap).toBe(0);
    expect(window.donePercent).toBe(25);
    expect(window.coveredPercent).toBe(100);
  });

  it("does not count an occurrence that is already logged as done", () => {
    const sameDay = addDays(AT, 1);
    const habits = [
      generateHabit(1, { logs: [log(sameDay)], times_per_month: 4 }),
    ];

    const window = getLifeAspectWindow({
      habits,
      scheduledByHabit: scheduledByHabit([[1, [sameDay]]]),
      at: AT,
    });

    expect(window.committed).toBe(0);
  });

  it("ignores habits with no sessions scheduled rather than failing on them", () => {
    const habits = [generateHabit(1, { logs: [], times_per_month: 4 })];

    const window = getLifeAspectWindow({
      habits,
      scheduledByHabit: new Map(),
      at: AT,
    });

    expect(window.committed).toBe(0);
    expect(window.status).toBe("drifting");
  });

  it("has nothing to say about an aspect with no habits", () => {
    const window = getLifeAspectWindow({
      habits: [],
      scheduledByHabit: new Map(),
      at: AT,
    });

    // callers skip these rather than render "0/0, on track"
    expect(window.target).toBe(0);
    expect(window.donePercent).toBe(0);
  });
});
