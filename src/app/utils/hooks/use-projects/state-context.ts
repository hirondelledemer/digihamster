import { projectsStore } from "./store";

export const ProjectsStateContext = projectsStore.StateContext;

export const useProjectsState = projectsStore.useEntityState;
