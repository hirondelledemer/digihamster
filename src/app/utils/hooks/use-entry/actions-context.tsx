import { createContext, useContext } from "react";
import { JournalRequestParams, UpdateEntryRequestParams } from "./api";
import { IJournalEntry } from "../../types/journal-entry";
import { ActionsContextValue } from "../use-crud/actions-context";

type EntryActionsContextValue = Omit<
  ActionsContextValue<JournalRequestParams, IJournalEntry>,
  "update"
> & {
  update(
    id: number,
    params: UpdateEntryRequestParams,
    onDone: () => void,
  ): void;
};

const DEFAULT_ENTRIES_ACTIONS: EntryActionsContextValue = {
  create: async () => null,
  update: async () => null,
  delete: () => {},
} as const;

export const EntriesActionsContext = createContext<EntryActionsContextValue>(
  DEFAULT_ENTRIES_ACTIONS,
);

export const useEntriesActions = () => useContext(EntriesActionsContext);
