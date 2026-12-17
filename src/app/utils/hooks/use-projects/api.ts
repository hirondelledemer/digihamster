import apiClient from "../../api-client";
import { createRestApi } from "../use-crud/api";
import { IProject } from "../../types/project";
import { ReorderingPosition } from "@/utils/projects/sort";

export type FieldsRequired = Pick<
  IProject,
  "title" | "color" | "life_aspect_id" | "status" | "description"
>;

export type CreateProjectParams = FieldsRequired;

export const PROJECTS_PATH = "/projects";
export const getProjectsPath = (id: number) => `${PROJECTS_PATH}/${id}`;
export const getProjectsPositionPath = (id: number) =>
  `${PROJECTS_PATH}/${id}/position`;

export const api = {
  ...createRestApi<IProject, CreateProjectParams>(PROJECTS_PATH),
  reorder: (id: number, params: ReorderingPosition) =>
    apiClient.patch(getProjectsPositionPath(id), params),
} as const;
