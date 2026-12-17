import { createRestApi } from "@/utils/hooks/use-crud/api";
import apiClient from "../../api-client";
import { ITask } from "../../types/task";

export type FieldsRequired = Pick<
  ITask,
  "title" | "project_id" | "description" | "status" | "deadline" | "event_id"
>;

export type CreateTaskParams = FieldsRequired;

export type TaskSortParams =
  | {
      to: "top" | "bottom";
    }
  | { after_id: number }
  | { before_id: number };

export const TASKS_PATH = "/tasks";
export const REORDER_TASKS_IN_THE_EVENT_PATH = "/tasks";

export const getTasksPath = (id: number) => `${TASKS_PATH}/${id}`;
export const getReorderTasksInTheEventPath = (eventId: number) =>
  `/events/${eventId}${TASKS_PATH}/order`;

export const getTaskPositionInProjectPath = (id: number) =>
  `${TASKS_PATH}/${id}/position`;

export const api = {
  ...createRestApi<ITask, CreateTaskParams>(TASKS_PATH),
  reorderTasksInTheEvent: (eventId: number, taskIds: number[]) =>
    apiClient.patch(getReorderTasksInTheEventPath(eventId), {
      task_ids: taskIds,
    }),
  reorderTasksInTheProject: (taskId: number, position: TaskSortParams) =>
    apiClient.patch(getTaskPositionInProjectPath(taskId), position),
} as const;
