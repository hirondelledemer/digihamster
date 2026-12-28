import { useEventsState } from "@/utils/hooks/use-events/state-context";
import { useRelationshipsState } from "@/utils/hooks/use-relationships/state-context";
import { useTasksForProject } from "@/utils/hooks/use-tasks/selectors";
import { IEvent } from "@/utils/types/event";
import {
  IRelationship,
  RelationshipEntityType,
} from "@/utils/types/relationship";
import { ITask, TaskStatus } from "@/utils/types/task";
import { isFuture } from "date-fns";
import { useMemo } from "react";

const isTaskScheduled = ({
  task,
  events,
  relationships,
}: {
  task: ITask;
  events: IEvent[];
  relationships: IRelationship[];
}) => {
  const eventIds = relationships
    .filter(
      (r) =>
        r.target_id === task.id &&
        r.target_type === RelationshipEntityType.Task &&
        r.source_type === RelationshipEntityType.Event,
    )
    .map((r) => r.source_id);

  const scheduledEvents = events.filter(
    (e) => eventIds.includes(e.id) && isFuture(e.end_at),
  );

  return !!scheduledEvents.length;
};

export const getCommittedTasks = ({
  tasks,
  events,
  relationships,
}: {
  tasks: ITask[];
  events: IEvent[];
  relationships: IRelationship[];
}): ITask[] => {
  const filteredForActiveStatus = tasks.filter(
    (task) =>
      task.status === TaskStatus.Doing ||
      (task.status === TaskStatus.Todo &&
        !!task.deadline &&
        isFuture(task.deadline)) ||
      (task.status === TaskStatus.Todo &&
        isTaskScheduled({ task, events, relationships })),
  );

  return filteredForActiveStatus;
};

/**
 *
 * @param projectId
 * @returns returns COMMITTED tasks:
 *   meaning the ones that are active or
 *   scheduled (either has a deadline or attached to the event in the future)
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
