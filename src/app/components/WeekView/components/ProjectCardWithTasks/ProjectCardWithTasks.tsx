import { ProjectSwitchableTask } from "@/app/components/EventRelationships/components/RelationshipNavigator/components/RelatedLocation/components/ProjectSwitchableTask";
import { ProjectProgressBar } from "@/app/components/ProjectProgressBar";
import {
  ProjectCard,
  ProjectCardProps,
  useProjectProgress,
} from "@/molecules/projects/ProjectCard";

import { ProjectStatus } from "@/utils/types/project";
import { FC } from "react";

export type ProjectCardWithTasksProps = Omit<ProjectCardProps, "children">;
export const ProjectCardWithTasks: FC<ProjectCardWithTasksProps> = ({
  project,
  ...props
}) => {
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
      <ProjectSwitchableTask project={project} />
    </ProjectCard>
  );
};
