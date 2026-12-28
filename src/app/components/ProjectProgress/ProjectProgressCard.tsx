"use client";
import React, { FC } from "react";
import { ProjectStatus } from "@/app/utils/types/project";
import {
  ProjectCard,
  type ProjectCardProps,
} from "@/molecules/projects/ProjectCard";

import { ProjectProgressBar } from "@/app/components/ProjectProgressBar";
import { useProjectProgress } from "@/molecules/projects/ProjectCard/utils/use-project-progress";

/** the card fills its own body, so children is not the caller's to pass */
export type ProjectProgressCardProps = Omit<ProjectCardProps, "children">;

export const ProjectProgressCard: FC<ProjectProgressCardProps> = ({
  project,
  ...props
}): JSX.Element => {
  const {
    activeTasksCount,
    completedTasksCount,
    completedEventsCount,
    allTasksCount,
  } = useProjectProgress(project);

  return (
    <ProjectCard project={project} {...props}>
      {project.status === ProjectStatus.Doing && (
        <ProjectProgressBar
          color={project.color}
          completedCount={completedTasksCount + completedEventsCount}
          allCount={allTasksCount}
          activeCount={activeTasksCount}
        />
      )}
    </ProjectCard>
  );
};
