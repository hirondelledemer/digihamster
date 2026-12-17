import apiClient from "../../api-client";
import { createRestApi } from "../use-crud/api";
import { IProject } from "../../types/project";

export type FieldsRequired = Pick<
  IProject,
  "title" | "color" | "life_aspect_id" | "status" | "description"
>;

export type CreateProjectParams = FieldsRequired;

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

export const api = {
  ...createRestApi<IProject, CreateProjectParams>(PROJECTS_PATH),
  // not CRUD: the backend owns `sort_order`, so moving a project is a request
  // about where it lands, not a patch of the row
  reorder: (id: number, params: ProjectSortParams) =>
    apiClient.patch(getProjectsPositionPath(id), params),
} as const;
