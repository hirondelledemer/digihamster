import React, { FC } from "react";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  ProjectCard,
  ProjectCardProps,
} from "@/molecules/projects/ProjectCard/ProjectCard";

export type SortableProjectCardProps = ProjectCardProps;

export const SortableProjectCard: FC<SortableProjectCardProps> = ({
  project,
  ...props
}): JSX.Element => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: project.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <ProjectCard
      project={project}
      attributes={attributes}
      listeners={listeners}
      setNodeRef={setNodeRef}
      style={style}
      {...props}
    />
  );
};
