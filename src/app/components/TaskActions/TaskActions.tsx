import React, { ReactNode, useState } from "react";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "../ui/context-menu";
import { ITask, TaskStatus } from "@/app/utils/types/task";
import TaskFormModal from "../TaskFormModal";
import { useTasksActions } from "@/app/utils/hooks/use-tasks/actions-context";
import { AdditionalAction, AdditionalActions } from "../AdditionalActions";
import {
  IconArrowBarToDown,
  IconArrowBarToUp,
  IconBackspace,
  IconCalendarCancel,
  IconCalendarPlus,
  IconCheck,
  IconEdit,
  IconProgressCheck,
  IconProgressDown,
  IconTrash,
} from "@tabler/icons-react";
import { useRelationshipsActions } from "@/app/utils/hooks/use-relationships/actions-context";
import { RelationshipEntityType } from "@/app/utils/types/relationship";
import { RelationshipType } from "@/app/utils/relationships/relationship-types";
import { QUERY_KEYS } from "@/app/utils/url/constants";
import { useSearchParams } from "next/navigation";

interface TaskActionProps {
  children: ReactNode;
  task: ITask;
  additionalActions?: AdditionalAction[];
}

export const TaskActions: React.FC<TaskActionProps> = ({
  children,
  task,
  additionalActions,
}) => {
  const [taskFormOpen, setTaskFormOpen] = useState<boolean>(false);
  const {
    update: editTask,
    delete: deleteTask,
    updateProjectOrder,
  } = useTasksActions();

  const searchParams = useSearchParams();
  const closeTaskForm = () => setTaskFormOpen(false);
  const selectedEventId = searchParams.get(QUERY_KEYS.eventId);

  const { create: createRelationship } = useRelationshipsActions();

  return (
    <>
      <TaskFormModal
        editMode
        open={taskFormOpen}
        onDone={closeTaskForm}
        onClose={closeTaskForm}
        task={task}
      />
      <ContextMenu>
        <ContextMenuTrigger>{children}</ContextMenuTrigger>
        <ContextMenuContent className="w-64">
          <AdditionalActions actions={additionalActions} />
          {selectedEventId && (
            <>
              <ContextMenuItem
                inset
                onClick={() =>
                  createRelationship({
                    source_id: Number(selectedEventId),
                    source_type: RelationshipEntityType.Event,
                    target_id: task.id,
                    target_type: RelationshipEntityType.Task,
                    relationship_type: RelationshipType.Contains,
                  })
                }
              >
                <IconCalendarPlus />
                Add to the active event
              </ContextMenuItem>
              <ContextMenuSeparator />
            </>
          )}
          {task.status === "done" && (
            <ContextMenuItem
              inset
              onClick={() =>
                editTask(task.id, { status: TaskStatus.Doing }, () =>
                  setTaskFormOpen(false),
                )
              }
            >
              <IconBackspace />
              Undo
            </ContextMenuItem>
          )}
          {!(task.status === "done") && (
            <ContextMenuItem
              inset
              onClick={() =>
                editTask(task.id, { status: TaskStatus.Done }, () =>
                  setTaskFormOpen(false),
                )
              }
            >
              <IconCheck />
              Complete
            </ContextMenuItem>
          )}
          {!task.event_id && task.status === TaskStatus.Doing && (
            <ContextMenuItem
              inset
              onClick={() =>
                editTask(task.id, { status: TaskStatus.Todo }, () =>
                  setTaskFormOpen(false),
                )
              }
            >
              <IconProgressDown />
              Deactivate
            </ContextMenuItem>
          )}
          {!task.event_id && !(task.status === TaskStatus.Doing) && (
            <ContextMenuItem
              inset
              onClick={() =>
                editTask(task.id, { status: TaskStatus.Doing }, () =>
                  setTaskFormOpen(false),
                )
              }
            >
              <IconProgressCheck />
              Activate
            </ContextMenuItem>
          )}
          <ContextMenuItem inset onClick={() => setTaskFormOpen(true)}>
            <IconEdit />
            Edit
          </ContextMenuItem>
          {!!task.event_id && (
            <ContextMenuItem
              inset
              onClick={() =>
                editTask(task.id, { event_id: null, status: TaskStatus.Doing })
              }
            >
              <IconCalendarCancel />
              Remove from event
            </ContextMenuItem>
          )}
          {!!task.deadline && (
            <ContextMenuItem
              inset
              onClick={() =>
                editTask(task.id, { deadline: null, status: TaskStatus.Doing })
              }
            >
              <IconCalendarCancel />
              Move to the list
            </ContextMenuItem>
          )}
          <ContextMenuSeparator />
          <ContextMenuItem
            inset
            onClick={() => updateProjectOrder(task.id, { to: "top" })}
          >
            <IconArrowBarToUp />
            Send to the top
          </ContextMenuItem>
          <ContextMenuItem
            inset
            onClick={() => updateProjectOrder(task.id, { to: "bottom" })}
          >
            <IconArrowBarToDown />
            Send to the bottom
          </ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem
            onClick={() => deleteTask(task.id)}
            variant="destructive"
          >
            <IconTrash />
            Delete
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    </>
  );
};
