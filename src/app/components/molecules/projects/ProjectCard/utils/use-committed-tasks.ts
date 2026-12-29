import { now } from "@/utils/date/now";
import { useEventsState } from "@/utils/hooks/use-events/state-context";
import { useRelationshipsState } from "@/utils/hooks/use-relationships/state-context";
import { useTasksForProject } from "@/utils/hooks/use-tasks/selectors";
import { EventStatus, IEvent } from "@/utils/types/event";
import {
  IRelationship,
  RelationshipEntityType,
} from "@/utils/types/relationship";
import { ITask, TaskStatus } from "@/utils/types/task";
import { isAfter } from "date-fns";
import { useMemo } from "react";

/**
 * Ids of every task booked into an event that is still going to happen.
 * Built once per call so the per-task check below is a lookup, not a scan.
 */
const getTaskIdsScheduledIntoLiveEvents = ({
  events,
  relationships,
}: {
  events: IEvent[];
  relationships: IRelationship[];
}): Set<number> => {
  const liveEventIds = new Set(
    events
      .filter(
        (e) => e.status === EventStatus.Pending && isAfter(e.end_at, now()),
      )
      .map((e) => e.id),
  );

  return new Set(
    relationships
      .filter(
        (r) =>
          r.source_type === RelationshipEntityType.Event &&
          r.target_type === RelationshipEntityType.Task &&
          liveEventIds.has(r.source_id),
      )
      .map((r) => r.target_id),
  );
};

export const taskHasScheduledEvents = ({
  task,
  events,
  relationships,
}: {
  task: ITask;
  events: IEvent[];
  relationships: IRelationship[];
}) => getTaskIdsScheduledIntoLiveEvents({ events, relationships }).has(task.id);

export const getCommittedTasks = ({
  tasks,
  events,
  relationships,
}: {
  tasks: ITask[];
  events: IEvent[];
  relationships: IRelationship[];
}): ITask[] => {
  const scheduledTaskIds = getTaskIdsScheduledIntoLiveEvents({
    events,
    relationships,
  });

  return tasks.filter(
    (task) =>
      task.status === TaskStatus.Doing ||
      (task.status === TaskStatus.Todo &&
        !!task.deadline &&
        isAfter(task.deadline, now())) ||
      (task.status === TaskStatus.Todo && scheduledTaskIds.has(task.id)),
  );
};

/**
 *
 * @param projectId
 * @returns returns COMMITTED tasks:
 *   meaning the ones that are have status Doing or
 *   status Todo but scheduled (either has a deadline or attached to the event in the future)
 */

export const useCommittedTasks = (projectId: number) => {
  const tasks = useTasksForProject(projectId);
  const { data: events } = useEventsState();
  const { data: relationships } = useRelationshipsState();

  return useMemo(
    () => getCommittedTasks({ tasks, events, relationships }),
    [tasks, events, relationships],
  );
};
