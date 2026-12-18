import { CrudState } from "../use-crud/actions";
import { ITask } from "../../types/task";
import { TasksExtraAction, TasksExtraActionType } from "./actions";
import { arrayMove } from "@dnd-kit/sortable";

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
    case TasksExtraActionType.SendToTheTop: {
      const oldIndex = state.data.findIndex(
        (task) => task.id === action.payload.id,
      );
      const newIndex = 0;

      const reordered = arrayMove(state.data, oldIndex, newIndex);

      return {
        ...state,
        data: reordered,
      };
    }
    case TasksExtraActionType.SendToTheBottom: {
      const oldIndex = state.data.findIndex(
        (task) => task.id === action.payload.id,
      );
      const newIndex = state.data.length - 1;

      const reordered = arrayMove(state.data, oldIndex, newIndex);

      return {
        ...state,
        data: reordered,
      };
    }
    default:
      return state;
  }
}
