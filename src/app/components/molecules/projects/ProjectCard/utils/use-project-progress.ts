import { useEventsByProject } from "@/utils/hooks/use-events/selectors";
import { useTasksForProject } from "@/utils/hooks/use-tasks/selectors";
import { EventStatus } from "@/utils/types/event";
import { IProject } from "@/utils/types/project";
import { TaskStatus } from "@/utils/types/task";
import { useMemo } from "react";
import { useCommittedTasks } from "./use-committed-tasks";

export const useProjectProgress = (project: IProject) => {
  const tasks = useTasksForProject(project.id);
  const committedTasks = useCommittedTasks(project.id);
  const events = useEventsByProject(project.id);
  const taskCount = tasks.length;
  const eventsCount = events.length;
  const completedTasksCount = useMemo(
    () => tasks.filter((task) => task.status === TaskStatus.Done).length,
    [tasks],
  );

  // Cancelled and Moved events are no longer relevant, so count as completed
  const completedEventsCount = useMemo(
    () => events.filter((e) => e.status !== EventStatus.Pending).length,
    [events],
  );

  const committedTasksCount = useMemo(
    () =>
      committedTasks.length +
      events.filter((e) => e.status === EventStatus.Pending).length,
    [committedTasks.length, events],
  );

  const allTasksCount = tasks.length + events.length;

  return {
    taskCount,
    eventsCount,
    committedTasksCount,
    completedTasksCount,
    completedEventsCount,
    allTasksCount,
  };
};
