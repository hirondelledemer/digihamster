import { CrudState } from "../use-crud/actions";
import { IProject } from "../../types/project";
import { ProjectsExtraAction, ProjectsExtraActionType } from "./actions";

/**
 * Handles the project-only actions. Everything CRUD is routed to
 * `crudReducer` before this is reached.
 */
export function projectsExtraReducer(
  state: CrudState<IProject>,
  action: ProjectsExtraAction
): CrudState<IProject> {
  switch (action.type) {
    case ProjectsExtraActionType.UpdateOrder: {
      const rank = new Map(
        action.payload.sortedIds.map((id, index) => [id, index])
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
