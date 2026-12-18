import { useCallback, useMemo } from "react";

import {
  createCrudStore,
  ExtraActionsArgs,
} from "../use-crud/create-crud-store";
import { CrudAction, CrudActionType } from "../use-crud/actions";
import { handleApiError, handleSuccessToast } from "../use-crud/toast";
import { now } from "../../date/now";
import {
  api,
  CreateTaskParams,
  TaskSortParams,
} from "@/utils/hooks/use-tasks/api";
import { ITask } from "@/utils/types/task";
import {
  TasksExtraAction,
  TasksExtraActionType,
} from "@/utils/hooks/use-tasks/actions";
import { tasksExtraReducer } from "@/utils/hooks/use-tasks/reducer";
import { toBackendDateTime } from "@/utils/date";

export interface TasksExtraActions {
  updateProjectOrder(
    id: number,
    params: TaskSortParams,
    sortedIds?: number[],
  ): Promise<void>;
  updateEventOrder(eventId: number, sortedIds: number[]): Promise<void>;
}

const useExtraActions = ({
  dispatch,
  toast,
}: ExtraActionsArgs<
  ITask,
  CrudAction<ITask> | TasksExtraAction
>): TasksExtraActions => {
  const updateProjectOrder = useCallback(
    async (id: number, params: TaskSortParams, sortedIds: number[] = []) => {
      if ("to" in params) {
        dispatch({
          type:
            params.to === "top"
              ? TasksExtraActionType.SendToTheTop
              : TasksExtraActionType.SendToTheBottom,
          payload: { id },
        });
      } else {
        dispatch({
          type: TasksExtraActionType.UpdateProjectOrder,
          payload: { sortedIds },
        });
      }

      try {
        await api.reorderTasksInTheProject(id, params);

        const response = await api.getAll();
        dispatch({
          type: CrudActionType.FinishLoading,
          payload: { data: response.data || [] },
        });

        handleSuccessToast(toast, "Tasks have been reordered successfully");
      } catch (e: unknown) {
        handleApiError(e, toast);
      }
    },
    [dispatch, toast],
  );

  const updateEventOrder = useCallback(
    async (eventId: number, sortedTaskIds: number[]) => {
      sortedTaskIds.forEach((id, index) => {
        dispatch({
          type: CrudActionType.Update,
          payload: { id, entity: { event_sort_order: index + 1 } },
        });
      });
      try {
        await api.reorderTasksInTheEvent(eventId, sortedTaskIds);
        handleSuccessToast(toast, "Tasks have been reordered successfully");
      } catch (e: unknown) {
        handleApiError(e, toast);
      }
    },
    [dispatch, toast],
  );

  return useMemo(
    () => ({ updateProjectOrder, updateEventOrder }),
    [updateProjectOrder, updateEventOrder],
  );
};

const defaultExtraActions: TasksExtraActions = {
  updateProjectOrder: async () => {},
  updateEventOrder: async () => {},
};

export const tasksStore = createCrudStore<
  ITask,
  CreateTaskParams,
  TasksExtraActions,
  TasksExtraAction
>({
  entityName: "Task",
  api,
  // `sort_order` and `created_at` are filled in by the backend; the optimistic
  // row carries stand-ins until the POST comes back
  toOptimistic: (data, tempId) => ({
    id: tempId,
    project_sort_order: "",
    created_at: toBackendDateTime(now()),
    event_sort_order: null,
    activated_at: null,
    completed_at: null,
    ...data,
  }),
  extraReducer: tasksExtraReducer,
  useExtraActions,
  defaultExtraActions,
});
