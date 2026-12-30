import { parseBackendDateTime } from "../date";
import { isOccurrence } from "../relationships/relationship-types";
import { EventStatus, IEvent } from "../types/event";
import { IRelationship, RelationshipEntityType } from "../types/relationship";

/**
 * The habit a relationship row books, and the event it books it into.
 *
 * A habit has no `event_id` - the link lives in the relationship table and is
 * written from whichever end the user happened to act on, so both directions
 * mean the same thing and both have to be read.
 */
const habitEventPair = (
  relationship: IRelationship,
): { habitId: number; eventId: number } | null => {
  const { source_type, source_id, target_type, target_id } = relationship;

  if (
    source_type === RelationshipEntityType.Habit &&
    target_type === RelationshipEntityType.Event
  ) {
    return { habitId: source_id, eventId: target_id };
  }

  if (
    source_type === RelationshipEntityType.Event &&
    target_type === RelationshipEntityType.Habit
  ) {
    return { habitId: target_id, eventId: source_id };
  }

  return null;
};

/**
 * When each habit is booked to happen: the habit -> relationships -> events
 * join, in one pass.
 *
 * This answers only "which events belong to which habit". Whether a session
 * still lies ahead, and what it does to the habit's standing, is
 * `getHabitWindow`'s job - which is why a completed event is left in here and
 * a cancelled one is not. A cancelled event is not a commitment at all, so
 * letting it through would leave a habit reading as covered by a session that
 * is never going to happen.
 *
 * Habits with nothing scheduled get no entry, so callers read it as
 * `scheduledByHabit.get(id) ?? []`.
 */
export const getScheduledByHabit = (
  events: IEvent[],
  relationships: IRelationship[],
): Map<number, Date[]> => {
  const plannableEvents = new Map(
    events
      .filter(
        (event) => event.status !== EventStatus.Cancelled && !!event.start_at,
      )
      .map((event) => [event.id, event] as const),
  );

  // keyed by event id so the same event linked twice is still one session
  const occurrencesByHabit = new Map<number, Map<number, Date>>();

  for (const relationship of relationships) {
    const pair = habitEventPair(relationship);

    if (!pair || !isOccurrence(relationship)) {
      continue;
    }

    const event = plannableEvents.get(pair.eventId);

    if (!event) {
      continue;
    }

    const occurrences =
      occurrencesByHabit.get(pair.habitId) ?? new Map<number, Date>();

    occurrences.set(pair.eventId, parseBackendDateTime(event.start_at));
    occurrencesByHabit.set(pair.habitId, occurrences);
  }

  return new Map(
    [...occurrencesByHabit].map(([habitId, occurrences]) => [
      habitId,
      [...occurrences.values()],
    ]),
  );
};
