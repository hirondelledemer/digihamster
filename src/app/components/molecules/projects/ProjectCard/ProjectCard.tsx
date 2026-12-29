import React, { CSSProperties, FC, ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../../ui/card";
import {
  IconArrowRightCircleFilled,
  IconCalendar,
  IconCircleCheck,
  IconProgressCheck,
  IconXboxX,
} from "@tabler/icons-react";
import { IProject, ProjectStatus } from "@/app/utils/types/project";
import { useProjectLifeAspectAssetIcon } from "@/app/utils/hooks/use-life-aspects/selectors";
import { DraggableAttributes } from "@dnd-kit/core";
import { SyntheticListenerMap } from "@dnd-kit/core/dist/hooks/utilities";
import { useProjectProgress } from "@/molecules/projects/ProjectCard/utils/use-project-progress";
import { ProjectActions } from "@/molecules/projects/ProjectCard/ProjectActions";

/** supplied by a drag/sort wrapper — callers of those wrappers never pass these */
export type ProjectCardDndProps = {
  setNodeRef?: (node: HTMLElement | null) => void;
  style?: CSSProperties;
  attributes?: DraggableAttributes;
  listeners?: SyntheticListenerMap;
};

export type ProjectCardProps = {
  project: IProject;
  selected?: boolean;
  onClick?(): void;
  children?: ReactNode;
} & ProjectCardDndProps;

export const ProjectCard: FC<ProjectCardProps> = ({
  project,
  selected,
  onClick,
  children,
  setNodeRef,
  style,
  attributes,
  listeners,
}): JSX.Element => {
  const assetIcon = useProjectLifeAspectAssetIcon(project);

  const { taskCount, eventsCount, completedTasksCount, completedEventsCount } =
    useProjectProgress(project);

  return (
    <ProjectActions project={project}>
      <Card
        className={`p-0 rounded-md hover:border hover:border-primary ${
          project.status === ProjectStatus.Cancelled
            ? "opacity-40 line-through"
            : ""
        } ${selected && "border border-[#791027]"}`}
        ref={setNodeRef}
        style={style}
        {...attributes}
        {...listeners}
      >
        <CardHeader className="pb-1 pt-3 px-3" onClick={onClick}>
          <CardTitle
            className="font-normal flex items-center justify-between"
            style={{ color: project?.color }}
          >
            <div className="text-xs uppercase flex items-center justify-between">
              {assetIcon} {project.title}
            </div>
            <div className="flex">
              {project.status === ProjectStatus.Done && (
                <IconCircleCheck
                  data-testid="completed-icon"
                  size={19}
                  color="black"
                  fill={project.color}
                  className="mr-1"
                />
              )}
              {project.status === ProjectStatus.Doing && (
                <div className="flex items-center text-xs gap-2">
                  {!!eventsCount && (
                    <div className="flex gap-1 items-center">
                      <IconCalendar size={12} />
                      {completedEventsCount}/{eventsCount}
                    </div>
                  )}
                  <div className="flex gap-1 items-center">
                    <IconProgressCheck size={12} />
                    {completedTasksCount}/{taskCount}
                  </div>
                </div>
              )}
              {project.status === ProjectStatus.Cancelled && (
                <IconXboxX
                  data-testid="disabled-icon"
                  size={19}
                  color="black"
                  fill={project.color}
                  className="mr-1"
                />
              )}
              {project.status === ProjectStatus.Todo && (
                <IconArrowRightCircleFilled
                  data-testid="disabled-icon"
                  size={19}
                  color="black"
                  fill={project.color}
                  className="mr-1"
                />
              )}
            </div>
          </CardTitle>
        </CardHeader>

        {/* empty: a body that renders null must not leave padding behind */}
        <CardContent className="pb-3 px-3 empty:p-0">{children}</CardContent>
      </Card>
    </ProjectActions>
  );
};
