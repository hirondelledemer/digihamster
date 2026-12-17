import { arrayMove } from "@dnd-kit/sortable";

export type ReorderingPosition =
  | {
      to: "top" | "bottom";
    }
  | { after_id: number }
  | { before_id: number };

export interface ReorderingParams {
  /** the new order, for the optimistic update */
  sortedIds: number[];
  /** where the backend should put the moved project */
  params: ReorderingPosition;
}

export const getReorderParams = <T extends { id: number }>(
  items: T[],
  activeId: number,
  overId: number,
): ReorderingParams | null => {
  const oldIndex = items.findIndex((item) => item.id === activeId);
  const newIndex = items.findIndex((item) => item.id === overId);

  if (oldIndex === -1 || newIndex === -1 || oldIndex === newIndex) {
    return null;
  }

  const reordered = arrayMove(items, oldIndex, newIndex);
  const movedIndex = reordered.findIndex((item) => item.id === activeId);
  const previous = reordered[movedIndex - 1];

  return {
    sortedIds: reordered.map((item) => item.id),
    // no item above it means it went to the top, which is the case the
    // neighbour params cannot express
    params: previous ? { after_id: previous.id } : { to: "top" },
  };
};
