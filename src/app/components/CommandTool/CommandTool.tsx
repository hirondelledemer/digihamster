"use client";

import { FC, useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "../ui/command";
import useHotKeys from "@/app/utils/hooks/use-hotkeys";
import {
  HABITS,
  HOME,
  PROJECTS,
  TIME_SPACES,
  WEEK,
  WIKI,
} from "@/app/utils/consts/routes";
import { DialogTitle } from "@radix-ui/react-dialog";
import TaskFormModal from "../TaskFormModal";
import { WIKI_MESSAGES } from "./types";
import { useTasksActions } from "@/app/utils/hooks/use-tasks/actions-context";
import { TaskStatus } from "@/utils/types/task";

export interface CommandToolProps {
  testId?: string;
}

export const commandToolTestId = "CommandTool-command-testid";
export const taskFormTestId = "CommandTool-task-form-testid";

const CommandTool: FC<CommandToolProps> = (): JSX.Element => {
  const [open, setOpen] = useState<boolean>(false);
  const [taskFormOpen, setTaskFormOpen] = useState<{
    open: boolean;
    taskIsActive: boolean;
  }>({ open: false, taskIsActive: false });

  useHotKeys([["mod+K", () => setOpen((open) => !open)]]);

  useEffect(() => {
    const handleMessage = (event: MessageEvent<{ type: string }>) => {
      if (event.data.type === WIKI_MESSAGES.cmd_k_pressed) {
        setOpen(true);
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  const { create: createNewTask } = useTasksActions();
  const [searchValue, setSearchValue] = useState<string>("");
  const router = useRouter();

  const handleFilter = (value: string, search: string): 1 | 0 => {
    if (value.includes(search)) return 1;
    if (value === "add quick task" && !search.startsWith("/")) return 1;
    return 0;
  };

  const gotToProjects = useCallback(() => {
    router.push(PROJECTS);
  }, [router]);

  const goToHome = useCallback(() => {
    router.push(HOME);
  }, [router]);

  const goToHabits = useCallback(() => {
    router.push(HABITS);
  }, [router]);

  const goToTimeSpace = useCallback(() => {
    router.push(TIME_SPACES);
  }, [router]);

  const gotToWiki = useCallback(() => {
    router.push(WIKI);
  }, [router]);

  const goToWeek = useCallback(() => {
    router.push(WEEK);
  }, [router]);

  const close = () => {
    setTaskFormOpen({ open: false, taskIsActive: false });
    setOpen(false);
  };

  const createQuickTask = useCallback(() => {
    createNewTask({
      title: searchValue,
      status: TaskStatus.Doing,
      deadline: null,
      description: "",
      project_id: null,
      event_id: null,
    });
    setOpen(false);
  }, [createNewTask, searchValue]);

  return (
    <>
      {taskFormOpen.open && (
        <TaskFormModal
          testId={taskFormTestId}
          onDone={close}
          onClose={close}
          open={taskFormOpen.open}
        />
      )}
      <CommandDialog
        data-testid={commandToolTestId}
        open={open}
        onOpenChange={setOpen}
        filter={handleFilter}
      >
        <DialogTitle className="hidden" />
        <CommandInput
          placeholder="Type a command or search..."
          value={searchValue}
          onValueChange={setSearchValue}
        />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Actions">
            <CommandItem
              onSelect={() => {
                setTaskFormOpen({ open: true, taskIsActive: true });
              }}
            >
              Create Task
            </CommandItem>
            <CommandItem onSelect={createQuickTask}>Add Quick Task</CommandItem>
          </CommandGroup>
          <CommandGroup heading="Go to">
            <CommandItem onSelect={goToHome}>/home</CommandItem>
            <CommandItem onSelect={gotToProjects}>/projects</CommandItem>
            <CommandItem onSelect={goToWeek}>/week</CommandItem>
            <CommandItem onSelect={goToHabits}>/habits</CommandItem>
            <CommandItem onSelect={goToTimeSpace}>/time-spaces</CommandItem>
            <CommandItem onSelect={gotToWiki}>/wiki</CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
};

export default CommandTool;
