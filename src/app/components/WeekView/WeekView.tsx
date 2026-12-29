import { ActiveTaskList } from "@/app/components/ActiveTaskList";
import Calendar from "@/app/components/Calendar";
import { EventInfoDrawer } from "@/app/components/WeekView/components/EventInfoDrawer";
import { ProjectList } from "@/app/components/WeekView/components/ProjectList/ProjectList";
import { ScrollArea } from "@/ui/scroll-area";

export const WeekView = (): JSX.Element => {
  return (
    <>
      <div className="flex h-screen">
        <div className="w-[80%]">
          <Calendar view="week" />
        </div>
        <div>
          <div className="w-full h-full p-6">
            <ScrollArea className="h-[50%] pb-5">
              <ProjectList />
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
