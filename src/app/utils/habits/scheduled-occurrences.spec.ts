import { generateEvent } from "../mocks/event";
import { generateRelationship } from "../mocks/relationship";
import { RelationshipType } from "../relationships/relationship-types";
import { EventStatus } from "../types/event";
import { RelationshipEntityType } from "../types/relationship";
import { getScheduledByHabit } from "./scheduled-occurrences";

const HABIT_ID = 1;
const OTHER_HABIT_ID = 2;

/** "this event is one session of that habit", stored habit -> event */
const occurrenceRow = (id: number, habitId: number, eventId: number) =>
  generateRelationship(id, {
    source_type: RelationshipEntityType.Habit,
    source_id: habitId,
    target_type: RelationshipEntityType.Event,
    target_id: eventId,
    relationship_type: RelationshipType.OccurrenceOf,
  });

/** the same link, stored the other way round */
const reversedOccurrenceRow = (id: number, habitId: number, eventId: number) =>
  generateRelationship(id, {
    source_type: RelationshipEntityType.Event,
    source_id: eventId,
    target_type: RelationshipEntityType.Habit,
    target_id: habitId,
    relationship_type: RelationshipType.OccurrenceOf,
  });

const eventAt = (id: number, startAt: string, status = EventStatus.Pending) =>
  generateEvent(id, { start_at: startAt, end_at: startAt, status });

/** order is not part of the contract, so compare as sorted instants */
const instantsFor = (result: Map<number, Date[]>, habitId: number): string[] =>
  (result.get(habitId) ?? []).map((d) => d.toISOString()).sort();

describe("getScheduledByHabit", () => {
  it("finds the events a habit is a session of, whichever way the row is stored", () => {
    const events = [
      eventAt(10, "2026-03-21T09:00:00Z"),
      eventAt(11, "2026-03-23T09:00:00Z"),
    ];
    const relationships = [
      occurrenceRow(1, HABIT_ID, 10),
      reversedOccurrenceRow(2, HABIT_ID, 11),
    ];

    expect(
      instantsFor(getScheduledByHabit(events, relationships), HABIT_ID),
    ).toEqual(["2026-03-21T09:00:00.000Z", "2026-03-23T09:00:00.000Z"]);
  });

  it("keeps each habit's occurrences separate", () => {
    const events = [
      eventAt(10, "2026-03-21T09:00:00Z"),
      eventAt(11, "2026-03-23T09:00:00Z"),
    ];
    const relationships = [
      occurrenceRow(1, HABIT_ID, 10),
      occurrenceRow(2, OTHER_HABIT_ID, 11),
    ];

    const result = getScheduledByHabit(events, relationships);

    expect(instantsFor(result, HABIT_ID)).toEqual(["2026-03-21T09:00:00.000Z"]);
    expect(instantsFor(result, OTHER_HABIT_ID)).toEqual([
      "2026-03-23T09:00:00.000Z",
    ]);
  });

  it("has no entry for a habit with nothing scheduled", () => {
    const result = getScheduledByHabit(
      [eventAt(10, "2026-03-21T09:00:00Z")],
      [],
    );

    expect(result.get(HABIT_ID)).toBeUndefined();
  });

  it("counts a legacy `related` habit-to-event row as a session", () => {
    // rows written before `occurrence_of` existed say `related`; dropping them
    // would make every habit created before the migration look unplanned
    const events = [eventAt(10, "2026-03-21T09:00:00Z")];
    const relationships = [
      generateRelationship(1, {
        source_type: RelationshipEntityType.Habit,
        source_id: HABIT_ID,
        target_type: RelationshipEntityType.Event,
        target_id: 10,
        relationship_type: RelationshipType.Related,
      }),
    ];

    expect(
      instantsFor(getScheduledByHabit(events, relationships), HABIT_ID),
    ).toHaveLength(1);
  });

  it("ignores links that are not between a habit and an event", () => {
    const events = [eventAt(10, "2026-03-21T09:00:00Z")];
    const relationships = [
      generateRelationship(1, {
        source_type: RelationshipEntityType.Habit,
        source_id: HABIT_ID,
        target_type: RelationshipEntityType.Note,
        target_id: 10,
      }),
      generateRelationship(2, {
        source_type: RelationshipEntityType.Event,
        source_id: 10,
        target_type: RelationshipEntityType.Journal,
        target_id: HABIT_ID,
      }),
    ];

    expect(getScheduledByHabit(events, relationships).size).toBe(0);
  });

  it("ignores a row pointing at an event that is not loaded", () => {
    const relationships = [occurrenceRow(1, HABIT_ID, 999)];

    expect(getScheduledByHabit([], relationships).size).toBe(0);
  });

  it("drops cancelled events", () => {
    // cancelling something must not leave the habit still looking covered
    const events = [
      eventAt(10, "2026-03-21T09:00:00Z", EventStatus.Cancelled),
      eventAt(11, "2026-03-23T09:00:00Z"),
    ];
    const relationships = [
      occurrenceRow(1, HABIT_ID, 10),
      occurrenceRow(2, HABIT_ID, 11),
    ];

    expect(
      instantsFor(getScheduledByHabit(events, relationships), HABIT_ID),
    ).toEqual(["2026-03-23T09:00:00.000Z"]);
  });

  it("keeps completed events — whether they count is the window's job, not this one", () => {
    const events = [eventAt(10, "2026-03-21T09:00:00Z", EventStatus.Completed)];
    const relationships = [occurrenceRow(1, HABIT_ID, 10)];

    expect(
      instantsFor(getScheduledByHabit(events, relationships), HABIT_ID),
    ).toHaveLength(1);
  });

  it("skips events with no start", () => {
    const events = [eventAt(10, "")];
    const relationships = [occurrenceRow(1, HABIT_ID, 10)];

    expect(getScheduledByHabit(events, relationships).size).toBe(0);
  });

  it("counts one event once, even if it is linked to the habit twice", () => {
    // a duplicate row would otherwise inflate `committed` and make the habit
    // look covered by a session that does not exist
    const events = [eventAt(10, "2026-03-21T09:00:00Z")];
    const relationships = [
      occurrenceRow(1, HABIT_ID, 10),
      reversedOccurrenceRow(2, HABIT_ID, 10),
    ];

    expect(
      instantsFor(getScheduledByHabit(events, relationships), HABIT_ID),
    ).toHaveLength(1);
  });
});
