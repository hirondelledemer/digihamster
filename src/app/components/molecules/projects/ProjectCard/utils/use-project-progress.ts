import { useEventsByProject } from "@/utils/hooks/use-events/selectors";
import { useTasksForProject } from "@/utils/hooks/use-tasks/selectors";
import { EventStatus } from "@/utils/types/event";
import { IProject } from "@/utils/types/project";
import { TaskStatus } from "@/utils/types/task";
import { useMemo } from "react";
import { useActivatedTasksForProject } from "./use-activated-tasks";

export const useProjectProgress = (project: IProject) => {
  const tasks = useTasksForProject(project.id);
  const activatedTasks = useActivatedTasksForProject(project.id);
  const events = useEventsByProject(project.id);
  const taskCount = tasks.length;
  const eventsCount = events.length;
  const completedTasksCount = useMemo(
    () => tasks.filter((task) => task.status === TaskStatus.Done).length,
    [tasks],
  );

  const completedEventsCount = useMemo(
    () => events.filter((e) => e.status !== EventStatus.Pending).length,
    [events],
  );

  const activeTasksCount = useMemo(
    () =>
      activatedTasks.length +
      events.filter((e) => e.status === EventStatus.Pending).length,
    [activatedTasks.length, events],
  );

  const allTasksCount = tasks.length + events.length;

  return {
    taskCount,
    eventsCount,
    activeTasksCount,
    completedTasksCount,
    completedEventsCount,
    allTasksCount,
  };
};
