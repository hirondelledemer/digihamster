import { tasksStore } from "./store";

export const TasksActionsContext = tasksStore.ActionsContext;

export const useTasksActions = tasksStore.useEntityActions;
