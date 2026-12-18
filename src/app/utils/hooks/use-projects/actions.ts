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
