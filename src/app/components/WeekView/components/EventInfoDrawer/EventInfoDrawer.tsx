"use client";

import React, { FC } from "react";

import { useSetSearchParams } from "@/app/utils/url/search-params";
import { QUERY_KEYS } from "@/app/utils/url/constants";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/ui/sheet";
import { useEventById } from "@/utils/hooks/use-events/selectors";
import { useSearchParams } from "next/navigation";
import { ActiveEventInfo } from "@/app/components/ActiveContext/components/ActiveEventInfo";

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
        <ActiveEventInfo event={selectedEvent} />
      </SheetContent>
    </Sheet>
  );
};
