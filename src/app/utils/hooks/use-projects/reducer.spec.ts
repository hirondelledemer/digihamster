import { generateCustomProjectsList } from "../../mocks/project";
import { ProjectsExtraActionType, UpdateOrderAction } from "./actions";
import { projectsExtraReducer } from "./reducer";

describe("projectsExtraReducer", () => {
  const projects = generateCustomProjectsList([
    { id: 1 },
    { id: 2 },
    { id: 3 },
  ]);

  it("should handle UPDATE_ORDER action", () => {
    const initialState = {
      isLoading: false,
      data: projects,
      errorMessage: undefined,
    };

    const action: UpdateOrderAction = {
      type: ProjectsExtraActionType.UpdateOrder,
      payload: { sortedIds: [3, 1, 2] },
    };

    const newState = projectsExtraReducer(initialState, action);

    expect(newState.data.map((project) => project.id)).toStrictEqual([3, 1, 2]);
  });

  it("should keep projects missing from sortedIds at the end", () => {
    const initialState = {
      isLoading: false,
      data: projects,
      errorMessage: undefined,
    };

    const action: UpdateOrderAction = {
      type: ProjectsExtraActionType.UpdateOrder,
      payload: { sortedIds: [3] },
    };

    const newState = projectsExtraReducer(initialState, action);

    expect(newState.data[0].id).toBe(3);
  });

  it("should leave the state alone for an action it does not own", () => {
    const initialState = {
      isLoading: false,
      data: projects,
      errorMessage: undefined,
    };

    const newState = projectsExtraReducer(initialState, {
      type: "NOT_A_PROJECTS_ACTION",
    } as never);

    expect(newState).toBe(initialState);
  });
});
