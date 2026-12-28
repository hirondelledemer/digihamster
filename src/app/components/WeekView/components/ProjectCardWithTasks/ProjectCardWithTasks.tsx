import { ProjectSwitchableTask } from "@/app/components/EventRelationships/components/RelationshipNavigator/components/RelatedLocation/components/ProjectSwitchableTask";
import {
  ProjectCard,
  ProjectCardProps,
  ProjectProgressSection,
} from "@/molecules/projects/ProjectCard";

import { FC } from "react";

/** the card fills its own body, so children is not the caller's to pass */
export type ProjectCardWithTasksProps = Omit<ProjectCardProps, "children">;

export const ProjectCardWithTasks: FC<ProjectCardWithTasksProps> = ({
  project,
  ...props
}) => {
  return (
    <ProjectCard project={project} {...props}>
      <ProjectProgressSection project={project} />
      <ProjectSwitchableTask project={project} />
    </ProjectCard>
  );
};
