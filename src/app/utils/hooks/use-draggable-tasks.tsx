"use client";

import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { snapCenterToCursor } from "@dnd-kit/modifiers";
import { useTasksActions } from "./use-tasks/actions-context";
import { useRelationshipsActions } from "@/utils/hooks/use-relationships/actions-context";
import { RelationshipEntityType } from "@/utils/types/relationship";
import { toBackendDateTime } from "@/utils/date";

export const DraggableTasksContextProvider = ({ children }: any) => {
  const { update: editTask } = useTasksActions();
  const { create: createRelationship } = useRelationshipsActions();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
  );

  return (
    <DndContext
      modifiers={[snapCenterToCursor]}
      sensors={sensors}
      onDragEnd={(props) => {
        if (props.over) {
          if (props.over.data.current?.containerType === "calendar") {
            editTask(props.active.data.current?.id, {
              deadline: toBackendDateTime(props.over.data.current.date),
            });
          } else {
            createRelationship({
              source_type: RelationshipEntityType.Event,
              source_id: Number(props.over.id),
              target_type: RelationshipEntityType.Task,
              target_id: Number(props.active.id),
            });
          }
        }
      }}
    >
      {children}
    </DndContext>
  );
};
