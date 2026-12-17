import { generateCustomProjectsList } from "../mocks/project";
import { getReorderParams } from "./sort";

describe("getProjectReorder", () => {
  const projects = generateCustomProjectsList([
    { id: 1 },
    { id: 2 },
    { id: 3 },
    { id: 4 },
  ]);

  it("should anchor to the project above when dragging down", () => {
    // 1 is dropped on 4, so it lands *after* 4 - the case `before_id` got wrong
    const reorder = getReorderParams(projects, 1, 4);

    expect(reorder?.sortedIds).toStrictEqual([2, 3, 4, 1]);
    expect(reorder?.params).toStrictEqual({ after_id: 4 });
  });

  it("should anchor to the project above when dragging up", () => {
    const reorder = getReorderParams(projects, 3, 2);

    expect(reorder?.sortedIds).toStrictEqual([1, 3, 2, 4]);
    expect(reorder?.params).toStrictEqual({ after_id: 1 });
  });

  it("should ask for the top when nothing is left above it", () => {
    const reorder = getReorderParams(projects, 4, 1);

    expect(reorder?.sortedIds).toStrictEqual([4, 1, 2, 3]);
    expect(reorder?.params).toStrictEqual({ to: "top" });
  });

  it("should keep the optimistic order and the request in agreement", () => {
    // the point of reading the anchor off the reordered list: whatever the
    // direction, the project named in `params` is the one shown above it
    [
      [1, 4],
      [1, 2],
      [4, 1],
      [3, 2],
      [2, 4],
    ].forEach(([activeId, overId]) => {
      const reorder = getReorderParams(projects, activeId, overId);
      const movedIndex = reorder!.sortedIds.indexOf(activeId);

      if ("to" in reorder!.params) {
        expect(movedIndex).toBe(0);
      } else if ("after_id" in reorder!.params) {
        expect(reorder!.sortedIds[movedIndex - 1]).toBe(
          reorder!.params.after_id,
        );
      } else {
        throw Error("expected the anchor to be the project above");
      }
    });
  });

  it("should do nothing when the project is dropped on itself", () => {
    expect(getReorderParams(projects, 2, 2)).toBeNull();
  });

  it("should do nothing when either project is missing", () => {
    // arrayMove with an index of -1 would silently produce a wrong order
    expect(getReorderParams(projects, 404, 2)).toBeNull();
    expect(getReorderParams(projects, 2, 404)).toBeNull();
  });
});
