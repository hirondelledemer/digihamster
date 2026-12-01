import React, { forwardRef } from "react";
import { Card, CardContent } from "@/app/components/ui/card";
import { MentionsConfigProps } from "./types";
import { useAttachmentsState } from "../hooks/use-attachments/state-context";
import { useItemSelectorHandler } from "./use-item-selector-handler";
import { Item, SelectableItem } from "./SelectableItem";

export type AttachmentsListProps = MentionsConfigProps;

export const AttachmentsList = forwardRef(
  ({ command, query }: AttachmentsListProps, ref) => {
    const { data: attachments } = useAttachmentsState();
    const items = attachments
      .filter((att) =>
        att.file_name.toLowerCase().startsWith(query.toLowerCase()),
      )
      .slice(0, 5)
      .map<Item>((att) => ({ id: att.id, label: att.file_name }));

    const handleSelectItem = (index: number) => {
      const item = items[index];

      command({
        id: `${item.id}`,
        label: item.label,
      });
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
          {items.map((attachment: Item, index: number) => {
            return (
              <SelectableItem
                key={attachment.id}
                selected={selectedIndex === index}
                onSelect={() => handleSelectItem(index)}
                item={attachment}
              />
            );
          })}
        </CardContent>
      </Card>
    );
  },
);

AttachmentsList.displayName = "AttachmentsList";
