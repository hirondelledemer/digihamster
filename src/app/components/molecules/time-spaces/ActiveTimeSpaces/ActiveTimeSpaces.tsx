"use client";

import { FC } from "react";

import { useCalendarDate } from "@/app/utils/hooks/use-calendar-date";
import {
  useActiveTimeSpaces,
  useTimeSpaceById,
} from "@/app/utils/hooks/use-time-spaces/selectors";
import { useRelationshipTree } from "@/utils/hooks/use-relationships/use-relationship-tree";
import { RelationshipEntityType } from "@/utils/types/relationship";
import { Card, CardContent, CardHeader, CardTitle } from "@/ui/card";
import { IconClock } from "@tabler/icons-react";
import { RelatedEntity } from "@/app/components/EventRelationships/components/RelationshipNavigator/components/RelatedEntity";

export interface ActiveTimeSpacesProps {
  testId?: string;
}

const ActiveTimeSpace: FC<{ id: number }> = ({ id }) => {
  const timeSpace = useTimeSpaceById(id);

  const tree = useRelationshipTree(
    { id: id, type: RelationshipEntityType.TimeSpace },
    {
      depth: 1,
      priority: "primary",
    },
  );

  if (!timeSpace) {
    return null;
  }

  return (
    <Card className="p-0 rounded-md">
      <CardHeader className="p-4 pt-2">
        <CardTitle className="flex gap-2">
          <IconClock
            size={16}
            color={timeSpace.color}
            className="hover:animate-wiggle cursor-pointer"
            aria-label="location"
          />
          <div style={{ color: timeSpace.color }}>{timeSpace.title}</div>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        {tree.children.map((child) => (
          <RelatedEntity
            key={child.edge?.id ?? `${child.entity.type}-${child.entity.id}`}
            node={child}
            variant="full"
          />
        ))}
      </CardContent>
    </Card>
  );
};

export const ActiveTimeSpaces: FC = () => {
  const { selectedDate } = useCalendarDate();
  const timeSpaces = useActiveTimeSpaces(selectedDate);

  if (!timeSpaces.length) {
    return null;
  }

  return (
    <div className="flex flex-col gap-2">
      {timeSpaces.map((t) => (
        <ActiveTimeSpace key={t.id} id={t.id} />
      ))}
    </div>
  );
};
