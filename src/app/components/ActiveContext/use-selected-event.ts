"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

import {
  useCurrentEvent,
  useEventById,
} from "@/app/utils/hooks/use-events/selectors";
import { IEvent } from "@/app/utils/types/event";
import { QUERY_KEYS } from "@/app/utils/url/constants";
import { useSetSearchParams } from "@/app/utils/url/search-params";

/** The event the panels are looking at, read straight off the url. */
export const useSelectedEvent = (): IEvent | null => {
  const searchParams = useSearchParams();
  const selectedEventId = searchParams.get(QUERY_KEYS.eventId);
  return useEventById(selectedEventId ? Number(selectedEventId) : null);
};

/**
 * Defaults `eventId` to whatever is happening now.
 *
 * Call this from exactly one component per page. `ActiveContext` and
 * `ActiveSecondaryContext` mount side by side on the home page, so while both
 * carried the effect the two of them fired the identical navigation in the
 * same tick. `ActiveContext` owns the default; every other panel just reads
 * the result through `useSelectedEvent`.
 *
 * It has to `replace`, not `push`. The user never asked for this navigation,
 * and a history entry here is a trap: Back lands on a url with no `eventId`,
 * which re-runs the effect and bounces them straight forward again.
 *
 * `selectedEventId` is deliberately left out of the dependency list. It is
 * read to decide whether to act, but listing it would re-run the effect the
 * instant the user clears the event and re-select it on top of them.
 */
export const useSetActiveEvent = (): void => {
  const currentEvent = useCurrentEvent();
  const searchParams = useSearchParams();
  const setParams = useSetSearchParams();

  const selectedEventId = searchParams.get(QUERY_KEYS.eventId);

  useEffect(() => {
    if (!selectedEventId && currentEvent) {
      setParams(QUERY_KEYS.eventId, currentEvent.id.toString(), {
        replace: true,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentEvent]);
};
