"use client";
import React, { FC } from "react";
import { HabitProgress } from "@/app/components/molecules/habits/HabitProgress";
import {
  getLifeAspectAssetIcon,
  useLifeAspectWindows,
} from "@/app/utils/hooks/use-life-aspects/selectors";

export const weekForecastTestId = "WeekForecast-testid";

/**
 * What this week's plan is worth, per life aspect.
 *
 * The same bar as on a habit card, one row up: solid is what has happened,
 * striped is what finishing the calendar would add. Planning a session and
 * watching the striped part grow is the point of putting it next to the
 * calendar rather than on the habits page.
 */
export const WeekForecast: FC = (): JSX.Element | null => {
  const lifeAspectWindows = useLifeAspectWindows();

  if (!lifeAspectWindows.length) {
    return null;
  }

  return (
    <div className="flex flex-col gap-3" data-testid={weekForecastTestId}>
      <div className="text-xs text-muted-foreground">
        if you finish what is planned
      </div>
      {lifeAspectWindows.map(({ lifeAspect, window }) => (
        <div key={lifeAspect.id} className="flex flex-col gap-1">
          <div className="flex items-center gap-1 text-sm">
            <span>{getLifeAspectAssetIcon(lifeAspect.asset)}</span>
            {lifeAspect.title}
          </div>
          <HabitProgress habitWindow={window} />
        </div>
      ))}
    </div>
  );
};
