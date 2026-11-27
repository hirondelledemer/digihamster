import React, { forwardRef } from "react";
import { Card, CardContent } from "@/app/components/ui/card";
import { MentionsConfigProps } from "./types";
import { useItemSelectorHandler } from "./use-item-selector-handler";
import { Item, SelectableItem } from "./SelectableItem";
import { useTimeSpacesState } from "@/utils/hooks/use-time-spaces/state-context";

export type TimeSpacesListProps = MentionsConfigProps;

export const TimeSpacesList = forwardRef(
  ({ command, query }: TimeSpacesListProps, ref) => {
    const { data: timeSpaces } = useTimeSpacesState();
    const items = timeSpaces
      .filter((att) => att.title.toLowerCase().startsWith(query.toLowerCase()))
      .slice(0, 5)
      .map<Item>((att) => ({ id: att.id, label: att.title }));

    const { selectedIndex, selectItem } = useItemSelectorHandler({
      command,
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
                onSelect={() => selectItem(index)}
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
