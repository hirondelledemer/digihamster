import { projectsStore } from "./store";

export const ProjectsActionsContext = projectsStore.ActionsContext;

export const useProjectsActions = projectsStore.useEntityActions;
