import React, { FC } from "react";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  ProjectCard,
  ProjectCardDndProps,
  ProjectCardProps,
} from "./ProjectCard";

export type SortableProjectCardProps = Omit<
  ProjectCardProps,
  keyof ProjectCardDndProps
>;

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
      {...props}
      attributes={attributes}
      listeners={listeners}
      setNodeRef={setNodeRef}
      style={style}
    />
  );
};
