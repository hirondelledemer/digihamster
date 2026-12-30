"use client";

import React, { FC } from "react";

import { useSetSearchParams } from "@/app/utils/url/search-params";
import { QUERY_KEYS } from "@/app/utils/url/constants";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/ui/sheet";
import { useEventById } from "@/utils/hooks/use-events/selectors";
import { useSearchParams } from "next/navigation";
import { ActiveEventInfo } from "@/app/components/ActiveContext/components/ActiveEventInfo";
import { ScrollArea } from "@/ui/scroll-area";
import { RelationshipNavigator } from "@/app/components/EventRelationships/components/RelationshipNavigator";
import { RelationshipEntityType } from "@/utils/types/relationship";
import { parseBackendDateTime } from "@/utils/date";

export const eventTitleTestId = "ActiveContext-event-title-testid";

export const EventInfoDrawer: FC = (): JSX.Element | null => {
  const searchParams = useSearchParams();
  const selectedEventId = searchParams.get(QUERY_KEYS.eventId);
  const setParams = useSetSearchParams();
  const selectedEvent = useEventById(
    selectedEventId ? Number(selectedEventId) : null,
  );

  const handleBackClick = () => setParams(QUERY_KEYS.eventId, null);

  if (!selectedEvent) {
    return null;
  }

  return (
    <Sheet open>
      <SheetContent
        side="right"
        onCloseClick={handleBackClick}
        onEscapeKeyDown={handleBackClick}
        aria-describedby="Event"
      >
        <SheetHeader>
          <SheetTitle>{selectedEvent.title}</SheetTitle>
        </SheetHeader>
        <div className="h-[60%]">
          <ActiveEventInfo event={selectedEvent} />
        </div>
        <ScrollArea className="h-[40%] flex flex-col gap-2">
          <RelationshipNavigator
            entityId={selectedEvent.id}
            entityType={RelationshipEntityType.Event}
            relationshipPriority="secondary"
            day={parseBackendDateTime(selectedEvent.start_at)}
          />
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
};
