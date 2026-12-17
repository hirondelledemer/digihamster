import { tasksStore } from "./store";

export const TasksStateContext = tasksStore.StateContext;

export const useTasksState = tasksStore.useEntityState;
