"use client";
import React, { FC } from "react";
import {
  ProjectCard,
  ProjectProgressSection,
  type ProjectCardProps,
} from "@/molecules/projects/ProjectCard";

/** the card fills its own body, so children is not the caller's to pass */
export type ProjectProgressCardProps = Omit<ProjectCardProps, "children">;

export const ProjectProgressCard: FC<ProjectProgressCardProps> = ({
  project,
  ...props
}): JSX.Element => {
  return (
    <ProjectCard project={project} {...props}>
      <ProjectProgressSection project={project} />
    </ProjectCard>
  );
};
