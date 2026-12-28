"use client";
import React, { FC } from "react";
import { IProject, ProjectStatus } from "@/app/utils/types/project";
import { useSetSearchParams } from "@/utils/url/search-params";
import { QUERY_KEYS } from "@/utils/url/constants";
import {
  ProjectCard as GenericProjectCard,
  type ProjectCardProps as GenericProjectCardProps,
} from "@/molecules/projects/ProjectCard";

import { ProjectProgressBar } from "@/app/components/ProjectProgressBar";
import { useProjectProgress } from "@/molecules/projects/ProjectCard/utils/use-project-progress";

export type ProjectProgressCardProps = {
  project: IProject;
} & GenericProjectCardProps;

export const ProjectProgressCard: FC<ProjectProgressCardProps> = ({
  project,
}): JSX.Element => {
  const setParams = useSetSearchParams();

  const {
    activeTasksCount,
    completedTasksCount,
    completedEventsCount,
    allTasksCount,
  } = useProjectProgress(project);

  return (
    <GenericProjectCard
      project={project}
      selected={false}
      onClick={() => setParams(QUERY_KEYS.projectId, project.id.toString())}
    >
      {project.status === ProjectStatus.Doing && (
        <ProjectProgressBar
          color={project.color}
          completedCount={completedTasksCount + completedEventsCount}
          allCount={allTasksCount}
          activeCount={activeTasksCount}
        />
      )}
    </GenericProjectCard>
  );
};
