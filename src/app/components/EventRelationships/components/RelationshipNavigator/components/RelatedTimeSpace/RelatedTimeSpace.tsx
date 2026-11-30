import { useNavigator } from "@/app/components/EventRelationships/navigator-context";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/app/components/ui/tooltip";
import { RelationshipNode } from "@/app/utils/hooks/use-relationships/use-relationship-tree";
import { RelationshipEntityType } from "@/app/utils/types/relationship";
import { IconClock } from "@tabler/icons-react";
import { FC } from "react";
import { RelatedEntity } from "../RelatedEntity";
import { EntityTypeIcon } from "../../../EntityTypeIcon";
import { RelatedEntityVariant } from "../RelatedEntity/RelatedEntity";
import { useSetSearchParams } from "@/app/utils/url/search-params";
import { QUERY_KEYS } from "@/app/utils/url/constants";
import { useTimeSpaceById } from "@/utils/hooks/use-time-spaces/selectors";

export const RelatedTimeSpace: FC<{
  id: number;
  variant: RelatedEntityVariant;
  /** whatever the walk put under this location; empty when it stopped here */
  related?: RelationshipNode[];
  /** neighbour types behind this one, for the hint row of little icons */
  summary?: RelationshipEntityType[];
}> = ({ id, variant, related = [], summary = [] }) => {
  const timeSpace = useTimeSpaceById(id);
  const { setActiveEntity } = useNavigator();
  const setParams = useSetSearchParams();

  const selectEntity = () =>
    setActiveEntity({
      id,
      type: RelationshipEntityType.TimeSpace,
    });

  if (!timeSpace) {
    return null;
  }

  if (variant === "compact" || variant === "icon") {
    return (
      <div className="flex flex-col items-center gap-1 w-[20px]">
        <Tooltip delayDuration={0}>
          <TooltipTrigger>
            <IconClock
              size={variant === "compact" ? 24 : 16}
              color={timeSpace.color}
              aria-label="location"
              className="cursor"
              onClick={selectEntity}
            />
          </TooltipTrigger>
          <TooltipContent className="w-[200px]" side="right">
            {timeSpace.title}
          </TooltipContent>
        </Tooltip>
        {variant === "compact" &&
          summary.map((type, i) => (
            <EntityTypeIcon key={`${type}-${i}`} type={type} size={16} />
          ))}
      </div>
    );
  }

  return (
    <div className="w-full">
      <Card className="p-0 rounded-md">
        <CardHeader className="p-4 pt-2">
          <CardTitle className="flex gap-2">
            <IconClock
              size={16}
              color={timeSpace.color}
              className="hover:animate-wiggle cursor-pointer"
              onClick={() =>
                setParams(QUERY_KEYS.locationId, timeSpace.id.toString())
              }
              aria-label="location"
            />
            <div style={{ color: timeSpace.color }}>{timeSpace.title}</div>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          {related.map((child) => (
            <RelatedEntity
              key={child.edge?.id ?? child.entity.id}
              node={child}
              variant="full"
            />
          ))}
        </CardContent>
      </Card>
    </div>
  );
};
