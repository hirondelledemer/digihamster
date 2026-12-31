import { RelationshipEntityType as T } from "../types/relationship";
import { canRelate, edgeTypeOf, matchesView, VIEWS } from "./edges";
import { EDGE_VIEWS, isTwoWay, oneWayFrom, showsEdge } from "./edge-views";
import { generateRelationship } from "../mocks/relationship";

/**
 * EDGE_VIEWS is not wired to anything. These tests are the only thing saying
 * it is a faithful restatement of EDGES and VIEWS rather than a sketch that
 * drifted - which is what makes it worth reading later.
 *
 * If you change VIEWS and these go red, that is the sketch asking to be
 * updated or deleted, not a bug in what ships. Deleting both files costs
 * nothing.
 */
const allTypes = Object.values(T);
const pairs = allTypes.flatMap((a) => allTypes.map((b) => [a, b] as const));

describe("EDGE_VIEWS restates EDGES", () => {
  it.each(pairs)("%s - %s agrees about whether it is an edge", (a, b) => {
    const listed = !!(EDGE_VIEWS[a]?.[b] || EDGE_VIEWS[b]?.[a]);

    expect([a, b, listed]).toEqual([a, b, canRelate(a, b)]);
  });

  it.each(pairs)("%s - %s agrees about the verb", (a, b) => {
    const spec = EDGE_VIEWS[a]?.[b] ?? EDGE_VIEWS[b]?.[a];
    if (!spec) {
      return;
    }

    // what a row of this pair resolves to, read through the shipping table
    const verb = edgeTypeOf(
      generateRelationship(1, {
        source_type: a,
        source_id: 1,
        target_type: b,
        target_id: 2,
      })
    );

    expect([a, b, spec.verb]).toEqual([a, b, verb]);
  });
});

describe("EDGE_VIEWS restates VIEWS", () => {
  it.each(pairs)("%s shows %s to the same extent", (a, b) => {
    if (!canRelate(a, b)) {
      return;
    }

    expect([a, b, showsEdge(a, b)]).toEqual([a, b, matchesView(a, b)]);
  });

  it.each(pairs)("%s nests %s to the same extent", (a, b) => {
    const spec = EDGE_VIEWS[a]?.[b];
    if (!spec) {
      return;
    }

    const asChild = (end: T, other: T) =>
      (
        VIEWS[end].asChild ?? [...VIEWS[end].primary, ...VIEWS[end].secondary]
      ).includes(other);

    expect([spec.from.nested, spec.to.nested]).toEqual([
      asChild(a, b),
      asChild(b, a),
    ]);
  });
});

describe("the question the pair table exists to answer", () => {
  it("calls a project's place one-way, readable from the place", () => {
    expect(isTwoWay(T.Project, T.Location)).toBe(false);
    expect(oneWayFrom(T.Project, T.Location)).toBe(T.Location);
    expect(oneWayFrom(T.Location, T.Project)).toBe(T.Location);
  });

  it("calls an event's place two-way", () => {
    expect(isTwoWay(T.Event, T.Location)).toBe(true);
    expect(oneWayFrom(T.Event, T.Location)).toBeNull();
  });

  it("says nothing about a pair that is not an edge", () => {
    expect(isTwoWay(T.Project, T.Task)).toBe(false);
    expect(oneWayFrom(T.Project, T.Task)).toBeNull();
  });
});
