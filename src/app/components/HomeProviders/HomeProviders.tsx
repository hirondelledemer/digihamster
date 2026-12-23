import { ComponentType, ReactNode } from "react";

import { EntriesContextProvider } from "@/app/utils/hooks/use-entry/provider";
import { NotesContextProvider } from "@/app/utils/hooks/use-notes/provider";
import { EventsContextProvider } from "@/app/utils/hooks/use-events/provider";
import { ProjectsContextProvider } from "@/app/utils/hooks/use-projects/provider";
import { CycleContextProvider } from "@/app/utils/hooks/use-cycle";
import { TasksContextProvider } from "@/app/utils/hooks/use-tasks/provider";
import { DraggableTasksContextProvider } from "@/app/utils/hooks/use-draggable-tasks";
import { CalendarDateContextProvider } from "@/app/utils/hooks/use-calendar-date";
import { LifeAspectsContextProvider } from "@/app/utils/hooks/use-life-aspects/provider";
import { HabitsContextProvider } from "@/app/utils/hooks/use-habits/provider";
import { RelationshipsContextProvider } from "@/app/utils/hooks/use-relationships/provider";
import { TooltipProvider } from "../ui/tooltip";
import { PeopleContextProvider } from "@/app/utils/hooks/use-people/provider";
import { LocationsContextProvider } from "@/app/utils/hooks/use-location/provider";
import { AttachmentsContextProvider } from "@/app/utils/hooks/use-attachments/provider";
import { TimeSpacesContextProvider } from "@/app/utils/hooks/use-time-spaces/provider";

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

export const HomeProviders = ({ children }: { children: ReactNode }) => {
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

export default HomeProviders;
