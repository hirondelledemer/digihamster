import { CrudState } from "../use-crud/actions";
import { ITask } from "../../types/task";
import { TasksExtraAction, TasksExtraActionType } from "./actions";

export function tasksExtraReducer(
  state: CrudState<ITask>,
  action: TasksExtraAction,
): CrudState<ITask> {
  switch (action.type) {
    case TasksExtraActionType.UpdateProjectOrder: {
      const rank = new Map(
        action.payload.sortedIds.map((id, index) => [id, index]),
      );

      const sorted = [...state.data].sort((a, b) => {
        const rankA = rank.get(a.id) ?? Number.POSITIVE_INFINITY;
        const rankB = rank.get(b.id) ?? Number.POSITIVE_INFINITY;
        return rankA - rankB;
      });

      return {
        ...state,
        data: sorted,
      };
    }
    default:
      return state;
  }
}
