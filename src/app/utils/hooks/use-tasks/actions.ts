export enum TasksExtraActionType {
  UpdateProjectOrder = "UPDATE_PROJECT_ORDER",
}

export interface UpdateProjectOrderAction {
  type: TasksExtraActionType.UpdateProjectOrder;
  payload: {
    sortedIds: number[];
  };
}

export type TasksExtraAction = UpdateProjectOrderAction;
