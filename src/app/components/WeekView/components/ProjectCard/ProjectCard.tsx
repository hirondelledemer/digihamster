import { ProjectSwitchableTask } from "@/app/components/EventRelationships/components/RelationshipNavigator/components/RelatedLocation/components/ProjectSwitchableTask";
import ProjectCard from "@/app/components/ProjectCard";
// import { useProjectById } from "@/utils/hooks/use-projects/selectors";
import { IProject } from "@/utils/types/project";
import { FC } from "react";

export const ProjectCardWithTasks: FC<{ project: IProject }> = ({
  project,
}) => {
  return (
    <ProjectCard project={project}>
      <ProjectSwitchableTask project={project} />
    </ProjectCard>
  );
};
