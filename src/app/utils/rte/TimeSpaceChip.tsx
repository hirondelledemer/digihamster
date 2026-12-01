import { type NodeViewProps, NodeViewWrapper } from "@tiptap/react";
import { IconClock } from "@tabler/icons-react";
import { useTimeSpaceById } from "@/utils/hooks/use-time-spaces/selectors";

export const TimeSpaceChip: React.FC<NodeViewProps> = ({ node }) => {
  const { id, label } = node.attrs;
  const timeSpace = useTimeSpaceById(Number(id));

  return (
    <NodeViewWrapper
      as="span"
      data-mention-id={id}
      className="text-xs inline-flex items-baseline gap-1"
      style={
        !!timeSpace
          ? {
              color: timeSpace.color,
            }
          : undefined
      }
    >
      <IconClock size={12} />
      <span>{label ?? id}</span>
    </NodeViewWrapper>
  );
};
