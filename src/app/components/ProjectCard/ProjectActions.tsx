import React, { FC, ReactNode, useState } from "react";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "../ui/context-menu";
import ProjectModalForm from "../ProjectModalForm";
import { IProject } from "@/app/utils/types/project";

export type ProjectActionsProps = {
  project: IProject;
  children: ReactNode;
};

const ProjectActions: FC<ProjectActionsProps> = ({
  project,
  children,
}): JSX.Element => {
  const [projectModalOpen, setProjectModalOpen] = useState<boolean>(false);

  const closeProjectForm = () => setProjectModalOpen(false);

  return (
    <>
      <ProjectModalForm
        editMode
        open={projectModalOpen}
        onDone={closeProjectForm}
        onClose={closeProjectForm}
        project={project}
      />
      <ContextMenu>
        <ContextMenuTrigger>{children}</ContextMenuTrigger>
        <ContextMenuContent className="w-64">
          <ContextMenuItem inset onClick={() => setProjectModalOpen(true)}>
            Edit
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    </>
  );
};

export default ProjectActions;
