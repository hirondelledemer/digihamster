import { useCallback, useMemo } from "react";

import {
  createCrudStore,
  ExtraActionsArgs,
} from "../use-crud/create-crud-store";
import { CrudAction, CrudActionType } from "../use-crud/actions";
import { handleApiError, handleSuccessToast } from "../use-crud/toast";
import { now } from "../../date/now";
import { IProject } from "../../types/project";
import { api, CreateProjectParams } from "./api";
import { ProjectsExtraAction, ProjectsExtraActionType } from "./actions";
import { projectsExtraReducer } from "./reducer";
import { ReorderingPosition } from "@/utils/projects/sort";

export interface ProjectsExtraActions {
  updateOrder(
    sortedIds: number[],
    id: number,
    params: ReorderingPosition,
  ): Promise<void>;
}

const useExtraActions = ({
  dispatch,
  toast,
}: ExtraActionsArgs<
  IProject,
  CrudAction<IProject> | ProjectsExtraAction
>): ProjectsExtraActions => {
  const updateOrder = useCallback(
    async (sortedIds: number[], id: number, params: ReorderingPosition) => {
      dispatch({
        type: ProjectsExtraActionType.UpdateOrder,
        payload: { sortedIds },
      });

      try {
        await api.reorder(id, params);

        // the new `sort_order` of every row is decided by the backend, so the
        // list is only correct again once it has been read back. No
        // `StartLoading` first — the rows on screen are good enough to look at
        // while this is in flight
        const response = await api.getAll();
        dispatch({
          type: CrudActionType.FinishLoading,
          payload: { data: response.data || [] },
        });

        handleSuccessToast(toast, "Projects have been reordered successfully");
      } catch (e: unknown) {
        handleApiError(e, toast);
      }
    },
    [dispatch, toast],
  );

  return useMemo(() => ({ updateOrder }), [updateOrder]);
};

const defaultExtraActions: ProjectsExtraActions = {
  updateOrder: async () => {},
};

export const projectsStore = createCrudStore<
  IProject,
  CreateProjectParams,
  ProjectsExtraActions,
  ProjectsExtraAction
>({
  entityName: "Project",
  api,
  // `sort_order` and `created_at` are filled in by the backend; the optimistic
  // row carries stand-ins until the POST comes back
  toOptimistic: (data, tempId) => ({
    id: tempId,
    sort_order: "",
    created_at: now().toISOString(),
    ...data,
  }),
  extraReducer: projectsExtraReducer,
  useExtraActions,
  defaultExtraActions,
});
