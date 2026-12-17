import { createContext, useContext } from "react";
import { FieldsRequired, ProjectSortParams } from "./api";
import { ActionsContextValue } from "../use-crud/actions-context";
import { IProject } from "../../types/project";

type ProjectActionsContextValue = ActionsContextValue<
  FieldsRequired,
  IProject
> & {
  updateOrder(
    sortedOrder: number[],
    id: number,
    params: ProjectSortParams,
  ): void;
};

const DEFAULT_PROJECTS_ACTIONS: ProjectActionsContextValue = {
  create: async () => null,
  update: async () => null,
  delete: () => {},
  updateOrder: () => {},
} as const;

export const ProjectsActionsContext = createContext<ProjectActionsContextValue>(
  DEFAULT_PROJECTS_ACTIONS,
);

export const useProjectsActions = () => useContext(ProjectsActionsContext);
