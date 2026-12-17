import { arrayMove } from "@dnd-kit/sortable";
import { IProject } from "../types/project";
import { ProjectSortParams } from "../hooks/use-projects/api";

export interface ProjectReorder {
  /** the new order, for the optimistic update */
  sortedIds: number[];
  /** where the backend should put the moved project */
  params: ProjectSortParams;
}

/**
 * Turns a drag into both halves of a reorder.
 *
 * `arrayMove` works in indexes and the backend works in neighbours, and the
 * translation between them is not direction-free: moving to index `n` lands
 * the project *after* the one it was dropped on when dragging down, and
 * *before* it when dragging up. So the anchor is read back off the reordered
 * list rather than guessed from `overId` — the request and the optimistic
 * update then come from the same array and cannot disagree.
 *
 * Returns `null` when there is nothing to do, including when either project
 * is missing: `arrayMove` with an index of -1 fails silently otherwise.
 */
export const getProjectReorder = (
  projects: IProject[],
  activeId: number,
  overId: number
): ProjectReorder | null => {
  const oldIndex = projects.findIndex((project) => project.id === activeId);
  const newIndex = projects.findIndex((project) => project.id === overId);

  if (oldIndex === -1 || newIndex === -1 || oldIndex === newIndex) {
    return null;
  }

  const reordered = arrayMove(projects, oldIndex, newIndex);
  const movedIndex = reordered.findIndex((project) => project.id === activeId);
  const previous = reordered[movedIndex - 1];

  return {
    sortedIds: reordered.map((project) => project.id),
    // no project above it means it went to the top, which is the case the
    // neighbour params cannot express
    params: previous ? { after_id: previous.id } : { to: "top" },
  };
};
