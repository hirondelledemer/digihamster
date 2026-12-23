"use client";
import React, { ComponentType, ReactNode, Suspense } from "react";
import { ProjectsContextProvider } from "@/app/utils/hooks/use-projects/provider";
import { LifeAspectsContextProvider } from "@/app/utils/hooks/use-life-aspects/provider";
import { TasksContextProvider } from "@/app/utils/hooks/use-tasks/provider";
import { LocationsContextProvider } from "../utils/hooks/use-location/provider";
import { RelationshipsContextProvider } from "../utils/hooks/use-relationships/provider";
import { EntriesContextProvider } from "@/utils/hooks/use-entry/provider";
import { NotesContextProvider } from "@/utils/hooks/use-notes/provider";
import { EventsContextProvider } from "@/utils/hooks/use-events/provider";
import { CycleContextProvider } from "@/utils/hooks/use-cycle";
import { DraggableTasksContextProvider } from "@/utils/hooks/use-draggable-tasks";
import { CalendarDateContextProvider } from "@/utils/hooks/use-calendar-date";
import { HabitsContextProvider } from "@/utils/hooks/use-habits/provider";
import { PeopleContextProvider } from "@/utils/hooks/use-people/provider";
import { TooltipProvider } from "@radix-ui/react-tooltip";
import { AttachmentsContextProvider } from "@/utils/hooks/use-attachments/provider";
import { TimeSpacesContextProvider } from "@/utils/hooks/use-time-spaces/provider";
import { WeekView } from "@/app/components/WeekView";
import CommandTool from "@/app/components/CommandTool";

const PROVIDERS: ComponentType<{ children: ReactNode }>[] = [
  EntriesContextProvider,
  NotesContextProvider,
  EventsContextProvider,
  ProjectsContextProvider,
  CycleContextProvider,
  TasksContextProvider,
  CalendarDateContextProvider,
  LifeAspectsContextProvider,
  HabitsContextProvider,
  RelationshipsContextProvider,
  DraggableTasksContextProvider,
  PeopleContextProvider,
  TooltipProvider,
  LocationsContextProvider,
  AttachmentsContextProvider,
  TimeSpacesContextProvider,
];

const WeekProviders = ({ children }: { children: ReactNode }) => {
  return (
    <>
      {PROVIDERS.reduceRight<ReactNode>(
        (tree, Provider) => (
          <Provider>{tree}</Provider>
        ),
        children,
      )}
    </>
  );
};

export default function WeekPage() {
  return (
    <WeekProviders>
      <CommandTool />
      {/* Calendar, the sidebar and the drawer all read `eventId` from the
          url, so nothing on this page can be prerendered. */}
      <Suspense>
        <WeekView />
      </Suspense>
    </WeekProviders>
  );
}
