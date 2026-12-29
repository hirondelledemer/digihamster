import { generateCustomTasksList, generateTask } from "@/utils/mocks/task";
import {
  getCommittedTasks,
  taskHasScheduledEvents,
} from "./use-committed-tasks";
import { generateCustomEventList } from "@/utils/mocks/event";
import { IEvent } from "@/models/event";
import {
  IRelationship,
  RelationshipEntityType,
} from "@/utils/types/relationship";
import { addDays, addHours, subDays } from "date-fns";
import { now as getNow } from "@/utils/date/now";
import { toBackendDateTime } from "@/utils/date";
import { generateCustomRelationshipsList } from "@/utils/mocks/relationship";
import { EventStatus } from "@/utils/types/event";
import { TaskStatus } from "@/utils/types/task";

jest.mock("@/utils/date/now");

describe("use-committed-tasks", () => {
  describe("taskHasScheduledEvents", () => {
    it("should NOT be committed if no events are attached", () => {
      const task = generateTask();
      const events = [] as const satisfies IEvent[];
      const relationships = [] as const satisfies IRelationship[];

      expect(taskHasScheduledEvents({ task, events, relationships })).toBe(
        false,
      );
    });

    it("should NOT be committed if attached events are in the past", () => {
      const task = generateTask();
      const now = getNow();
      const startDate = subDays(now, 1);
      const endDate = addHours(startDate, 1);
      const startAt = toBackendDateTime(startDate);
      const endAt = toBackendDateTime(endDate);
      const events = generateCustomEventList([
        { start_at: startAt, end_at: endAt },
        { start_at: startAt, end_at: endAt },
        { start_at: startAt, end_at: endAt },
      ]);

      const relationships = generateCustomRelationshipsList([
        {
          source_type: RelationshipEntityType.Event,
          source_id: events[0].id,
          target_type: RelationshipEntityType.Task,
          target_id: task.id,
        },
        {
          source_type: RelationshipEntityType.Event,
          source_id: events[1].id,
          target_type: RelationshipEntityType.Task,
          target_id: task.id,
        },
        {
          source_type: RelationshipEntityType.Event,
          source_id: events[2].id,
          target_type: RelationshipEntityType.Task,
          target_id: task.id,
        },
      ]);

      expect(taskHasScheduledEvents({ task, events, relationships })).toBe(
        false,
      );
    });

    it("should NOT be committed if attached events are not Pending", () => {
      const task = generateTask();
      const now = getNow();
      const startDate = addDays(now, 1);
      const endDate = addHours(startDate, 1);
      const startAt = toBackendDateTime(startDate);
      const endAt = toBackendDateTime(endDate);
      const events = generateCustomEventList([
        { start_at: startAt, end_at: endAt, status: EventStatus.Cancelled },
        { start_at: startAt, end_at: endAt, status: EventStatus.Completed },
        { start_at: startAt, end_at: endAt, status: EventStatus.Moved },
      ]);

      const relationships = generateCustomRelationshipsList([
        {
          source_type: RelationshipEntityType.Event,
          source_id: events[0].id,
          target_type: RelationshipEntityType.Task,
          target_id: task.id,
        },
        {
          source_type: RelationshipEntityType.Event,
          source_id: events[1].id,
          target_type: RelationshipEntityType.Task,
          target_id: task.id,
        },
        {
          source_type: RelationshipEntityType.Event,
          source_id: events[2].id,
          target_type: RelationshipEntityType.Task,
          target_id: task.id,
        },
      ]);

      expect(taskHasScheduledEvents({ task, events, relationships })).toBe(
        false,
      );
    });

    it("should be committed if attached events are pending AND in the future", () => {
      const task = generateTask();
      const now = getNow();
      const startDate = addDays(now, 1);
      const endDate = addHours(startDate, 1);
      const startAt = toBackendDateTime(startDate);
      const endAt = toBackendDateTime(endDate);
      const events = generateCustomEventList([
        { start_at: startAt, end_at: endAt, status: EventStatus.Pending },
        { start_at: startAt, end_at: endAt, status: EventStatus.Pending },
        { start_at: startAt, end_at: endAt, status: EventStatus.Pending },
      ]);

      const relationships = generateCustomRelationshipsList([
        {
          source_type: RelationshipEntityType.Event,
          source_id: events[0].id,
          target_type: RelationshipEntityType.Task,
          target_id: task.id,
        },
        {
          source_type: RelationshipEntityType.Event,
          source_id: events[1].id,
          target_type: RelationshipEntityType.Task,
          target_id: task.id,
        },
        {
          source_type: RelationshipEntityType.Event,
          source_id: events[2].id,
          target_type: RelationshipEntityType.Task,
          target_id: task.id,
        },
      ]);

      expect(taskHasScheduledEvents({ task, events, relationships })).toBe(
        true,
      );
    });
  });

  describe("getCommittedTasks", () => {
    it("should return tasks that have a deadline, have relevant events attached or are active", () => {
      const now = getNow();
      const startDateInThePast = subDays(now, 1);
      const endDateInThePast = addHours(startDateInThePast, 1);
      const startAtInThePast = toBackendDateTime(startDateInThePast);
      const endAtInThePast = toBackendDateTime(endDateInThePast);

      const startDateInTheFuture = addDays(now, 1);
      const endDateInTheFuture = addHours(startDateInTheFuture, 1);
      const startAtInTheFuture = toBackendDateTime(startDateInTheFuture);
      const endAtInTheFuture = toBackendDateTime(endDateInTheFuture);

      // const events = generateCustomEventList([
      const tasks = generateCustomTasksList([
        { deadline: startAtInThePast }, // not committed - deadline is in the past
        { deadline: startAtInTheFuture }, // committed - deadline is in the future
        { status: TaskStatus.Doing }, // committed - active task
        { status: TaskStatus.Todo }, // committed - has relevant event in the future
        { status: TaskStatus.Todo }, // not committed - has cancelled event in the future
        { status: TaskStatus.Todo }, // not committed - has past event attached
      ]);

      const events = generateCustomEventList([
        { start_at: startAtInThePast, end_at: endAtInThePast }, // past event
        {
          start_at: startAtInTheFuture,
          end_at: endAtInTheFuture,
          status: EventStatus.Pending,
        }, // future event
        {
          start_at: startAtInThePast,
          end_at: endAtInThePast,
          status: EventStatus.Pending,
        }, // past, but not completed
        {
          start_at: startAtInTheFuture,
          end_at: endAtInTheFuture,
          status: EventStatus.Cancelled,
        }, // future, but cancelled
      ]);

      const relationships = generateCustomRelationshipsList([
        {
          source_type: RelationshipEntityType.Event,
          source_id: events[1].id,
          target_type: RelationshipEntityType.Task,
          target_id: tasks[3].id,
        },
        {
          source_type: RelationshipEntityType.Event,
          source_id: events[3].id,
          target_type: RelationshipEntityType.Task,
          target_id: tasks[4].id,
        },
        {
          source_type: RelationshipEntityType.Event,
          source_id: events[2].id,
          target_type: RelationshipEntityType.Task,
          target_id: tasks[5].id,
        },
      ]);

      expect(getCommittedTasks({ tasks, events, relationships })).toStrictEqual(
        [tasks[1], tasks[2], tasks[3]],
      );
    });
  });
});
