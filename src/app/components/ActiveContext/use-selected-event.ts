"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import {
  useCurrentEvent,
  useEventById,
} from "@/app/utils/hooks/use-events/selectors";
import { IEvent } from "@/app/utils/types/event";
import { QUERY_KEYS } from "@/app/utils/url/constants";
import { useSetSearchParams } from "@/utils/url/search-params";

export const useSelectedEvent = (): IEvent | null => {
  const searchParams = useSearchParams();
  const selectedEventId = searchParams.get(QUERY_KEYS.eventId);
  return useEventById(selectedEventId ? Number(selectedEventId) : null);
};

/**
 * sets the active event if there is none
 */
export const useSetActiveEvent = () => {
  const currentEvent = useCurrentEvent();
  const searchParams = useSearchParams();
  const router = useRouter();
  const setParams = useSetSearchParams();

  const selectedEventId = searchParams.get(QUERY_KEYS.eventId);

  useEffect(() => {
    if (!selectedEventId && currentEvent) {
      setParams(QUERY_KEYS.eventId, currentEvent.id.toString());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router, currentEvent]);
};
