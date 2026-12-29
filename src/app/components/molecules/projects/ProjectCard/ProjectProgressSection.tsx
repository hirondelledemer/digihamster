import React, { FC } from "react";
import { IProject, ProjectStatus } from "@/utils/types/project";
import { ProjectProgressBar } from "@/app/components/ProjectProgressBar";
import { useProjectProgress } from "./utils/use-project-progress";

export type ProjectProgressSectionProps = {
  project: IProject;
};

/**
 * The progress bar as a card body. Renders nothing unless the project is
 * being worked on, so call sites do not repeat the status check.
 */
export const ProjectProgressSection: FC<ProjectProgressSectionProps> = ({
  project,
}) => {
  const {
    committedTasksCount,
    completedTasksCount,
    completedEventsCount,
    allTasksCount,
  } = useProjectProgress(project);

  if (project.status !== ProjectStatus.Doing) {
    return null;
  }

  return (
    <ProjectProgressBar
      color={project.color}
      completedCount={completedTasksCount + completedEventsCount}
      allCount={allTasksCount}
      activeCount={committedTasksCount}
    />
  );
};
