import { useMemo } from "react";
import { getHabitWindow, HabitWindow } from "../../habits/habit-progress";
import { getScheduledByHabit } from "../../habits/scheduled-occurrences";
import { IHabitWithLogs } from "../../types/habit";
import { RelationshipEntityType } from "../../types/relationship";
import { useEventsState } from "../use-events/state-context";
import { useRelationshipsState } from "../use-relationships/state-context";
import { useHabitsState } from "./state-context";

type GroupedHabits = {
  [k in number]: IHabitWithLogs[];
};

/** @deprecated feature is gone */
export const useHabitsGroupedByEvents = (): GroupedHabits | undefined => {
  const { data: habits, isLoading: isHabitsLoading } = useHabitsState();
  const { data: relationships, isLoading: isRelationshipsLoading } =
    useRelationshipsState();

  if (isHabitsLoading || isRelationshipsLoading || !habits || !relationships) {
    return undefined;
  }

  const expandedJournalEntries = habits.map((habit) => ({
    ...habit,
    event_id: relationships.find(
      (r) =>
        r.target_id === habit.id &&
        r.target_type === RelationshipEntityType.Habit &&
        r.source_type === RelationshipEntityType.Event,
    )?.source_id,
  }));

  const groupedHabits = expandedJournalEntries.reduce<GroupedHabits>(
    (acc, current) => {
      if (current.event_id !== undefined) {
        return {
          ...acc,
          [current.event_id]: [
            ...(acc[current.event_id] ? acc[current.event_id] : []),
            current,
          ],
        };
      }

      return {
        ...acc,
      };
    },
    {},
  );

  return groupedHabits;
};

/** @deprecated feature is gone */
export const useHabitsForEvent = (eventId: number): IHabitWithLogs[] => {
  const { data: habits, isLoading: isHabitsLoading } = useHabitsState();
  const { data: relationships, isLoading: isRelationshipsLoading } =
    useRelationshipsState();

  if (isHabitsLoading || isRelationshipsLoading || !habits || !relationships) {
    return [];
  }

  const expandedHabits = habits.map((h) => ({
    ...h,
    event_id: relationships.find(
      (r) =>
        r.target_id === h.id &&
        r.target_type === RelationshipEntityType.Habit &&
        r.source_type === RelationshipEntityType.Event,
    )?.source_id,
  }));

  const filteredHabits = expandedHabits.filter(
    (entry) => entry.event_id === eventId,
  );

  return filteredHabits;
};

export const useHabitById = (
  id: number | null | undefined,
): IHabitWithLogs | null => {
  const { data } = useHabitsState();

  if (id === null || id === undefined) {
    return null;
  }

  return data.find((habit) => habit.id === id) ?? null;
};

/**
 * When every habit is booked to happen.
 *
 * The join is done for all habits at once rather than per habit: it is one
 * pass over the relationship table either way, and the aggregate views need
 * every habit anyway.
 */
export const useScheduledByHabit = (): Map<number, Date[]> => {
  const { data: events } = useEventsState();
  const { data: relationships } = useRelationshipsState();

  return useMemo(
    () => getScheduledByHabit(events, relationships),
    [events, relationships],
  );
};

/**
 * The done / committed / gap split for a habit.
 */
export const useHabitWindow = (
  habitId: number | null | undefined,
): HabitWindow | null => {
  const habit = useHabitById(habitId);
  const scheduledByHabit = useScheduledByHabit();

  if (!habit) {
    return null;
  }

  return getHabitWindow({
    habit,
    scheduled: scheduledByHabit.get(habit.id) ?? [],
  });
};

export const useHabitsByLifeAspectId = (
  lifeAspectId: number | undefined,
): IHabitWithLogs[] => {
  const { data: habits } = useHabitsState();
  return habits.filter((h) => h.life_aspect_id === lifeAspectId);
};
