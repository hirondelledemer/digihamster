import React, { forwardRef } from "react";
import { Card, CardContent } from "@/app/components/ui/card";
import { MentionsConfigProps } from "./types";
import { useItemSelectorHandler } from "./use-item-selector-handler";
import { Item, SelectableItem } from "./SelectableItem";
import { useTimeSpacesState } from "@/utils/hooks/use-time-spaces/state-context";
import { useTimeSpacesActions } from "@/utils/hooks/use-time-spaces/actions-context";
import { IDateRangeParams, TimeSpaceKind } from "@/utils/types/time-space";
import { toBackendDateTime } from "@/utils/date";
import { getTodayWithZeroHours } from "@/utils/date/now";
import {
  addDays,
  endOfDay,
  nextFriday,
  nextMonday,
  nextSaturday,
  nextSunday,
  nextThursday,
  nextTuesday,
  nextWednesday,
} from "date-fns";

export type TimeSpacesListProps = MentionsConfigProps;

type TimeSpaceOptions = {
  id: number;
  title: string;
  params: IDateRangeParams;
};

const nowDate = getTodayWithZeroHours();

const TIME_SPACES = [
  {
    id: -1,
    title: "Tomorrow",
    params: {
      start: toBackendDateTime(addDays(nowDate, 1)),
      end: toBackendDateTime(endOfDay(addDays(nowDate, 1))),
    },
  },
  {
    id: -2,
    title: "Monday",
    params: {
      start: toBackendDateTime(nextMonday(nowDate)),
      end: toBackendDateTime(endOfDay(nextMonday(nowDate))),
    },
  },
  {
    id: -3,
    title: "Tuesday",
    params: {
      start: toBackendDateTime(nextTuesday(nowDate)),
      end: toBackendDateTime(endOfDay(nextTuesday(nowDate))),
    },
  },
  {
    id: -4,
    title: "Wednesday",
    params: {
      start: toBackendDateTime(nextWednesday(nowDate)),
      end: toBackendDateTime(endOfDay(nextWednesday(nowDate))),
    },
  },
  {
    id: -5,
    title: "Thursday",
    params: {
      start: toBackendDateTime(nextThursday(nowDate)),
      end: toBackendDateTime(endOfDay(nextThursday(nowDate))),
    },
  },
  {
    id: -6,
    title: "Friday",
    params: {
      start: toBackendDateTime(nextFriday(nowDate)),
      end: toBackendDateTime(endOfDay(nextFriday(nowDate))),
    },
  },
  {
    id: -7,
    title: "Saturday",
    params: {
      start: toBackendDateTime(nextSaturday(nowDate)),
      end: toBackendDateTime(endOfDay(nextSaturday(nowDate))),
    },
  },
  {
    id: -8,
    title: "Sunday",
    params: {
      start: toBackendDateTime(nextSunday(nowDate)),
      end: toBackendDateTime(endOfDay(nextSunday(nowDate))),
    },
  },
  {
    id: -9,
    title: "Weekend",
    params: {
      start: toBackendDateTime(nextSaturday(nowDate)),
      end: toBackendDateTime(endOfDay(nextSunday(nowDate))),
    },
  },
] as const satisfies TimeSpaceOptions[];

export const TimeSpacesList = forwardRef(
  ({ command, query }: TimeSpacesListProps, ref) => {
    const { data: timeSpaces } = useTimeSpacesState();
    const { create } = useTimeSpacesActions();

    const items = [...timeSpaces, ...TIME_SPACES]
      .filter((att) => att.title.toLowerCase().startsWith(query.toLowerCase()))
      .slice(0, 5)
      .map<Item>((att) => ({ id: att.id, label: att.title }));

    const handleCreateTimeSpace = async (id: number) => {
      const selectedItem = TIME_SPACES.find((t) => t.id === id);
      if (!selectedItem) {
        return null;
      }

      const createdTimeSpace = await create({
        title: selectedItem.title,
        kind: TimeSpaceKind.DateRange,
        params: selectedItem.params!,
      });

      if (createdTimeSpace) {
        command({
          id: `${createdTimeSpace.id}`,
          label: createdTimeSpace.title,
        });
      }
    };

    const handleSelectItem = (index: number) => {
      const item = items[index];

      if (Number(item.id) < 0) {
        handleCreateTimeSpace(item.id);
      } else {
        command({
          id: `${item.id}`,
          label: item.label,
        });
      }
      return;
    };

    const { selectedIndex } = useItemSelectorHandler({
      selectItem: handleSelectItem,
      query,
      ref,
      items,
    });

    return (
      <Card>
        <CardContent className="py-2 px-4">
          {items.map((timeSpace: Item, index: number) => {
            return (
              <SelectableItem
                key={timeSpace.id}
                selected={selectedIndex === index}
                onSelect={() => handleSelectItem(index)}
                item={timeSpace}
              />
            );
          })}
        </CardContent>
      </Card>
    );
  },
);

TimeSpacesList.displayName = "TimeSpacesList";
