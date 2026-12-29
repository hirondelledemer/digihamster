"use client";
import React, { FC } from "react";
import { useProjectsState } from "@/app/utils/hooks/use-projects/state-context";
import { ProjectStatus } from "@/app/utils/types/project";
import { useSetSearchParams } from "@/utils/url/search-params";
import { QUERY_KEYS } from "@/utils/url/constants";
import { ProjectProgressCard } from "./ProjectProgressCard";

const ProjectProgress: FC = (): JSX.Element => {
  const { data: projects } = useProjectsState();
  const setParams = useSetSearchParams();

  const activeProjects = projects.filter(
    (project) => project.status === ProjectStatus.Doing,
  );

  return (
    <div className="flex flex-col gap-3">
      {activeProjects.map((project) => (
        <ProjectProgressCard
          key={project.id}
          project={project}
          selected={false}
          onClick={() => setParams(QUERY_KEYS.projectId, project.id.toString())}
        />
      ))}
    </div>
  );
};

export default ProjectProgress;
