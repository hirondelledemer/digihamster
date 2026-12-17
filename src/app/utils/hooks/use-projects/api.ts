import apiClient from "../../api-client";
import { IProject } from "../../types/project";

export type FieldsRequired = Pick<
  IProject,
  "title" | "color" | "life_aspect_id" | "status" | "description"
>;

export const PROJECTS_PATH = "/projects";
export const getProjectsPath = (id: number) => `${PROJECTS_PATH}/${id}`;
export const getProjectsPositionPath = (id: number) =>
  `${PROJECTS_PATH}/${id}/position`;

export type ProjectSortParams =
  | {
      to: "top" | "bottom";
    }
  | { after_id: number }
  | { before_id: number };

// TODO: use generic crud here
export const api = {
  getProjects: () => apiClient.get<IProject[]>("/projects"),
  createProject: (data: FieldsRequired) =>
    apiClient.post<IProject>(PROJECTS_PATH, data),
  updateProject: (id: number, props: Partial<IProject>) =>
    apiClient.patch<IProject, IProject>(getProjectsPath(id), props),
  deleteProject: (id: number) => apiClient.delete(getProjectsPath(id)),
  reorder: (id: number, params: ProjectSortParams) =>
    apiClient.patch(getProjectsPositionPath(id), params),
} as const;
