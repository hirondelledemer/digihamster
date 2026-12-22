import { ActiveTaskList } from "@/app/components/ActiveTaskList";
import Calendar from "@/app/components/Calendar";
import ProjectProgress from "@/app/components/ProjectProgress";
import { EventInfoDrawer } from "@/app/components/WeekView/components/EventInfoDrawer";
import { ScrollArea } from "@/ui/scroll-area";

export const WeekView = (): JSX.Element => {
  return (
    <>
      <div className="flex h-screen">
        <div className="grow">
          <Calendar view="week" />
        </div>
        <div>
          <div className="w-full h-full p-6">
            <ScrollArea className="h-[50%] pb-5">
              <ProjectProgress />
            </ScrollArea>
            <ScrollArea className="h-[50%] flex flex-col gap-2">
              <ActiveTaskList />
            </ScrollArea>
          </div>
        </div>
      </div>
      <EventInfoDrawer />
    </>
  );
};
