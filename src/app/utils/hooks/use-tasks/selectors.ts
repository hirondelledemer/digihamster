"use client";

import { useMemo } from "react";
import { sortInTheEvent } from "../../tasks/sort";
import { ITask, TaskStatus } from "../../types/task";
import { useTasksState } from "./state-context";

export const useActiveTasks = (): ITask[] => {
  const { data } = useTasksState();

  return data.filter(
    (task) =>
      task.status === TaskStatus.Doing || task.status === TaskStatus.Todo,
  );
};

export const useTasksForEvent = (eventId: number): ITask[] => {
  const { data } = useTasksState();

  return sortInTheEvent(data).filter((task) => task.event_id === eventId);
};

export const useTasksForProject = (projectId: number): ITask[] => {
  const { data } = useTasksState();

  return useMemo(
    () => data.filter((task) => task.project_id === projectId),
    [data, projectId],
  );
};

/**
 *
 * @param projectId
 * @returns Tasks that have TODO or DOING status.
 */
export const useActiveTasksForProject = (projectId: number): ITask[] => {
  const { data } = useTasksState();
  return data.filter(
    (t) =>
      t.project_id === projectId &&
      (t.status === TaskStatus.Doing || t.status === TaskStatus.Todo),
  );
};

export const useFirstTaskForTheProjects = (projectIds: number[]): ITask[] => {
  const { data } = useTasksState(); // TODO: rename

  return projectIds.map((projectId) => {
    return data.filter(
      (t) =>
        t.project_id === projectId &&
        (t.status === TaskStatus.Doing || t.status === TaskStatus.Todo),
    )[0];
  });
};

export const useTaskById = (id: number | null | undefined): ITask | null => {
  const { data } = useTasksState();

  if (id === null || id === undefined) {
    return null;
  }

  return data.find((task) => task.id === id) ?? null;
};

export const useTasksByIds = (ids: number[]): ITask[] => {
  const { data } = useTasksState();

  return data.filter((task) => ids.includes(task.id));
};
