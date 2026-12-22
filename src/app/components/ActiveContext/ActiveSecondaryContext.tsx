"use client";

import React, { FC } from "react";

import { useSetActiveEvent, useSelectedEvent } from "./use-selected-event";
import { Agent } from "../Agent";
import ProjectProgress from "../ProjectProgress";
import HealthChart from "../HealthChart";
import { RelationshipNavigator } from "../EventRelationships/components/RelationshipNavigator";
import { RelationshipEntityType } from "@/app/utils/types/relationship";
import { ScrollArea } from "@/app/components/ui/scroll-area";
import { parseBackendDateTime } from "@/utils/date";
import { ActiveTaskList } from "../ActiveTaskList";
import { ActiveTimeSpaces } from "@/molecules/time-spaces/ActiveTimeSpaces";

export const ActiveSecondaryContext: FC = (): JSX.Element | null => {
  useSetActiveEvent();
  const selectedEvent = useSelectedEvent();

  if (!selectedEvent) {
    return (
      <>
        <Agent />
        <ProjectProgress />
        <HealthChart />
      </>
    );
  }

  return (
    <div className="w-full h-full">
      <ScrollArea className="h-[50%] pb-5">
        <ActiveTaskList />
      </ScrollArea>
      <ScrollArea className="h-[50%] flex flex-col gap-2">
        <ActiveTimeSpaces />
        <RelationshipNavigator
          entityId={selectedEvent.id}
          entityType={RelationshipEntityType.Event}
          relationshipPriority="secondary"
          day={parseBackendDateTime(selectedEvent.start_at)}
        />
      </ScrollArea>
    </div>
  );
};
