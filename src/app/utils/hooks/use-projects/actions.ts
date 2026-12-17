/**
 * Only the actions `crudReducer` does not already own live here — create,
 * update and delete come from `../use-crud/actions`.
 */
export enum ProjectsExtraActionType {
  UpdateOrder = "UPDATE_ORDER",
}

export interface UpdateOrderAction {
  type: ProjectsExtraActionType.UpdateOrder;
  payload: {
    sortedIds: number[];
  };
}

export type ProjectsExtraAction = UpdateOrderAction;
