import { ActiveTaskList } from "@/app/components/ActiveTaskList";
import Calendar from "@/app/components/Calendar";
import { EventInfoDrawer } from "@/app/components/WeekView/components/EventInfoDrawer";
import { ProjectList } from "@/app/components/WeekView/components/ProjectList/ProjectList";
import { WeekForecast } from "@/app/components/WeekView/components/WeekForecast";
import { ScrollArea } from "@/ui/scroll-area";

export const WeekView = (): JSX.Element => {
  return (
    <>
      <div className="flex h-screen">
        <div className="w-[80%]">
          <Calendar view="week" />
        </div>
        <div>
          {/* the forecast keeps its height and the two lists share what is
              left, so adding a row to it does not push a list off screen */}
          <div className="w-full h-full p-6 flex flex-col gap-4">
            <WeekForecast />
            <ScrollArea className="flex-1 min-h-0 pb-5">
              <ProjectList />
            </ScrollArea>
            <ScrollArea className="flex-1 min-h-0 flex flex-col gap-2">
              <ActiveTaskList />
            </ScrollArea>
          </div>
        </div>
      </div>
      <EventInfoDrawer />
    </>
  );
};
