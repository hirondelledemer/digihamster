import { useEventsState } from "@/utils/hooks/use-events/state-context";
import { useRelationshipsState } from "@/utils/hooks/use-relationships/state-context";
import { useTasksForProject } from "@/utils/hooks/use-tasks/selectors";
import { RelationshipEntityType } from "@/utils/types/relationship";
import { ITask, TaskStatus } from "@/utils/types/task";
import { isFuture } from "date-fns";

export const useTaskHasScheduledEvents = (): ((t: ITask) => boolean) => {
  const { data: events } = useEventsState();
  const { data: relationships } = useRelationshipsState();

  const isTaskScheduled = (task: ITask) => {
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

  return isTaskScheduled;
};

/**
 *
 * @param projectId
 * @returns returns ACTIVATED tasks:
 *   meaning the ones that are active or
 *   scheduled (either has a deadline or attached to the event in the future)
 */
export const useActivatedTasksForProject = (projectId: number): ITask[] => {
  const tasks = useTasksForProject(projectId);
  const isTaskScheduled = useTaskHasScheduledEvents();

  const filteredForActiveStatus = tasks.filter(
    (task) =>
      task.status === TaskStatus.Doing ||
      (task.status === TaskStatus.Todo &&
        !!task.deadline &&
        isFuture(task.deadline)) ||
      (task.status === TaskStatus.Todo && isTaskScheduled(task)),
  );

  return filteredForActiveStatus;
};
