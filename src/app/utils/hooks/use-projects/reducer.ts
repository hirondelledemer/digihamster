import {
  ProjectsState,
  ProjectsStateAction,
  ProjectsStateActionType,
} from "./actions";

export function reducer(state: ProjectsState, action: ProjectsStateAction) {
  switch (action.type) {
    case ProjectsStateActionType.StartLoading: {
      return {
        ...state,
        isLoading: true,
        data: [],
        defaultProject: null,
      };
    }
    case ProjectsStateActionType.FinishLoading: {
      return {
        ...state,
        isLoading: false,
        data: action.payload.data,
        defaultProject: action.payload.defaultProject ?? null,
      };
    }
    case ProjectsStateActionType.Error: {
      return {
        ...state,
        isLoading: false,
        data: [],
        defaultProject: null,
        errorMessage: action.payload.errorMessage,
      };
    }
    case ProjectsStateActionType.CreateProject: {
      return {
        ...state,
        isLoading: true,
        data: [...state.data, action.payload.project],
      };
    }
    case ProjectsStateActionType.UpdateProject: {
      return {
        ...state,
        isLoading: false,
        data: state.data.map((p) =>
          p.id === action.payload.id ? { ...p, ...action.payload.project } : p,
        ),
      };
    }
    case ProjectsStateActionType.DeleteProject: {
      return {
        ...state,
        isLoading: false,
        data: state.data.filter((project) => project.id !== action.payload.id),
      };
    }
    case ProjectsStateActionType.UpdateOrder: {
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
    default: {
      throw Error("Unknown action");
    }
  }
}
