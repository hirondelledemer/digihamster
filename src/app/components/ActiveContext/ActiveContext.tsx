"use client";

import React, { FC } from "react";

import { useSetActiveEvent, useSelectedEvent } from "./use-selected-event";
import { ActiveTaskList } from "../ActiveTaskList";
import { Button } from "../ui/button";
import { IconArrowLeft } from "@tabler/icons-react";
import { ActiveEventInfo } from "./components/ActiveEventInfo";
import { useSetSearchParams } from "@/app/utils/url/search-params";
import { QUERY_KEYS } from "@/app/utils/url/constants";

export const eventTitleTestId = "ActiveContext-event-title-testid";

export const ActiveContext: FC = (): JSX.Element | null => {
  useSetActiveEvent();
  const selectedEvent = useSelectedEvent();
  const setParams = useSetSearchParams();

  const handleBackClick = () => setParams(QUERY_KEYS.eventId, null);

  if (!selectedEvent) {
    return <ActiveTaskList />;
  }

  return (
    <div className="w-full h-full">
      <div className="flex items-center">
        <Button
          variant="ghost"
          size="icon"
          aria-label="back"
          onClick={handleBackClick}
        >
          <IconArrowLeft />
        </Button>
        <div className="text-xl" data-testid={eventTitleTestId}>
          {selectedEvent.title}
        </div>
      </div>
      <ActiveEventInfo event={selectedEvent} />
    </div>
  );
};
