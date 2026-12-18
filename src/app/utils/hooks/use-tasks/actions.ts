export enum TasksExtraActionType {
  UpdateProjectOrder = "UPDATE_PROJECT_ORDER",
  SendToTheTop = "SEND_TO_THE_TOP",
  SendToTheBottom = "SEND_TO_THE_BOTTOM",
}

export interface UpdateProjectOrderAction {
  type: TasksExtraActionType.UpdateProjectOrder;
  payload: {
    sortedIds: number[];
  };
}
export interface SendTaskToTheTopAction {
  type: TasksExtraActionType.SendToTheTop;
  payload: {
    id: number;
  };
}
export interface SendTaskToTheBottomAction {
  type: TasksExtraActionType.SendToTheBottom;
  payload: {
    id: number;
  };
}

export type TasksExtraAction =
  | UpdateProjectOrderAction
  | SendTaskToTheTopAction
  | SendTaskToTheBottomAction;
