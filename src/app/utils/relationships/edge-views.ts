import { RelationshipEntityType as T } from "../types/relationship";
import { RelationshipType } from "./relationship-types";

/**
 * EXPERIMENTAL - nothing reads this yet.
 *
 * A sketch of EDGES and VIEWS merged into one table keyed by the *pair*
 * rather than by the entity, so that the thing you usually want to know -
 * "does this link read from both ends or only one?" - is one lookup instead
 * of a comparison of two lists in two places.
 *
 * Generated from EDGES and VIEWS as they stood when it was written, so today
 * it says exactly what they say; `edge-views.spec.ts` pins that. It is here
 * to be read and argued with, not adopted. See the trade-offs at the bottom
 * before wiring anything to it.
 */

/** how an edge reads from one of its two ends */
export interface EdgeEnd {
  /**
   * Which panel the neighbour lands in when you are standing on this end,
   * or null when this end does not show the edge at all.
   *
   * null is the one-way case: the link is real and the other end shows it,
   * this one just does not. A project `at` a location is the worked example
   * - the place lists what you do there, the project does not list where.
   */
  panel: "primary" | "secondary" | null;
  /**
   * Whether this end still shows the neighbour when it is itself somebody
   * else's neighbour rather than the thing you opened. False narrows a card
   * that would otherwise drag its own context in behind it.
   */
  nested: boolean;
}

export interface EdgeSpec {
  verb: RelationshipType;
  /** read from the canonical source - the outer key of this table */
  from: EdgeEnd;
  /** read from the canonical target - the inner key */
  to: EdgeEnd;
}

/**
 * Listed once per pair, in the canonical direction, exactly as EDGES is. A
 * row stored the other way round is the same entry read from `to`.
 */
export const EDGE_VIEWS: Partial<
  Record<T, Partial<Record<T, EdgeSpec>>>
> = {
  [T.Task]: {
    [T.Task]: {
      verb: RelationshipType.Blocks,
      from: { panel: "primary", nested: true },
      to: { panel: "primary", nested: true },
    },
    [T.Location]: {
      verb: RelationshipType.At,
      from: { panel: "secondary", nested: true },
      to: { panel: "primary", nested: true },
    },
    [T.TimeSpace]: {
      verb: RelationshipType.At,
      from: { panel: "secondary", nested: true },
      to: { panel: "primary", nested: true },
    },
    [T.Person]: {
      verb: RelationshipType.Includes,
      from: { panel: "secondary", nested: true },
      to: { panel: "primary", nested: true },
    },
    [T.Attachment]: {
      verb: RelationshipType.Contains,
      from: { panel: "secondary", nested: true },
      to: { panel: "primary", nested: true },
    },
  },
  [T.Event]: {
    [T.Event]: {
      verb: RelationshipType.Related,
      from: { panel: "primary", nested: true },
      to: { panel: "primary", nested: true },
    },
    [T.Task]: {
      verb: RelationshipType.Contains,
      from: { panel: "primary", nested: true },
      to: { panel: "secondary", nested: true },
    },
    [T.Habit]: {
      verb: RelationshipType.OccurrenceOf,
      from: { panel: "primary", nested: true },
      to: { panel: "secondary", nested: false },
    },
    [T.Location]: {
      verb: RelationshipType.At,
      from: { panel: "secondary", nested: true },
      to: { panel: "secondary", nested: false },
    },
    [T.TimeSpace]: {
      verb: RelationshipType.At,
      from: { panel: "secondary", nested: true },
      to: { panel: "primary", nested: false },
    },
    [T.Person]: {
      verb: RelationshipType.Includes,
      from: { panel: "primary", nested: true },
      to: { panel: "primary", nested: true },
    },
    [T.Attachment]: {
      verb: RelationshipType.Contains,
      from: { panel: "secondary", nested: true },
      to: { panel: "primary", nested: true },
    },
  },
  [T.Project]: {
    [T.Project]: {
      verb: RelationshipType.Blocks,
      from: { panel: "primary", nested: true },
      to: { panel: "primary", nested: true },
    },
    [T.Habit]: {
      verb: RelationshipType.Contains,
      from: { panel: "primary", nested: true },
      to: { panel: "secondary", nested: false },
    },
    [T.Location]: {
      verb: RelationshipType.At,
      from: { panel: null, nested: false },
      to: { panel: "primary", nested: true },
    },
    [T.TimeSpace]: {
      verb: RelationshipType.At,
      from: { panel: null, nested: false },
      to: { panel: "primary", nested: true },
    },
    [T.Person]: {
      verb: RelationshipType.Includes,
      from: { panel: "secondary", nested: true },
      to: { panel: "secondary", nested: true },
    },
    [T.Attachment]: {
      verb: RelationshipType.Contains,
      from: { panel: "primary", nested: true },
      to: { panel: "primary", nested: true },
    },
  },
  [T.Habit]: {
    [T.Location]: {
      verb: RelationshipType.At,
      from: { panel: "secondary", nested: false },
      to: { panel: "primary", nested: true },
    },
    [T.TimeSpace]: {
      verb: RelationshipType.At,
      from: { panel: "secondary", nested: false },
      to: { panel: "primary", nested: true },
    },
    [T.Person]: {
      verb: RelationshipType.Includes,
      from: { panel: "primary", nested: true },
      to: { panel: "primary", nested: true },
    },
  },
  [T.Journal]: {
    [T.Journal]: {
      verb: RelationshipType.Continues,
      from: { panel: "primary", nested: true },
      to: { panel: "primary", nested: true },
    },
    [T.Task]: {
      verb: RelationshipType.During,
      from: { panel: "primary", nested: true },
      to: { panel: "primary", nested: true },
    },
    [T.Event]: {
      verb: RelationshipType.During,
      from: { panel: "primary", nested: true },
      to: { panel: "primary", nested: true },
    },
    [T.Habit]: {
      verb: RelationshipType.During,
      from: { panel: "primary", nested: true },
      to: { panel: "primary", nested: true },
    },
    [T.Location]: {
      verb: RelationshipType.At,
      from: { panel: "secondary", nested: true },
      to: { panel: "secondary", nested: false },
    },
    [T.TimeSpace]: {
      verb: RelationshipType.At,
      from: { panel: "secondary", nested: true },
      to: { panel: "primary", nested: false },
    },
    [T.Person]: {
      verb: RelationshipType.Includes,
      from: { panel: "primary", nested: true },
      to: { panel: "primary", nested: true },
    },
    [T.Attachment]: {
      verb: RelationshipType.Contains,
      from: { panel: "primary", nested: true },
      to: { panel: "primary", nested: true },
    },
  },
  [T.Note]: {
    [T.Note]: {
      verb: RelationshipType.Related,
      from: { panel: "primary", nested: true },
      to: { panel: "primary", nested: true },
    },
    [T.Task]: {
      verb: RelationshipType.Annotates,
      from: { panel: "primary", nested: true },
      to: { panel: "primary", nested: true },
    },
    [T.Event]: {
      verb: RelationshipType.Annotates,
      from: { panel: "primary", nested: true },
      to: { panel: "primary", nested: true },
    },
    [T.Project]: {
      verb: RelationshipType.Annotates,
      from: { panel: "primary", nested: true },
      to: { panel: "primary", nested: true },
    },
    [T.Habit]: {
      verb: RelationshipType.Annotates,
      from: { panel: "primary", nested: true },
      to: { panel: "primary", nested: true },
    },
    [T.Person]: {
      verb: RelationshipType.Annotates,
      from: { panel: "secondary", nested: true },
      to: { panel: "primary", nested: true },
    },
    [T.Location]: {
      verb: RelationshipType.Annotates,
      from: { panel: "secondary", nested: true },
      to: { panel: "secondary", nested: false },
    },
    [T.TimeSpace]: {
      verb: RelationshipType.Annotates,
      from: { panel: "secondary", nested: true },
      to: { panel: "primary", nested: false },
    },
    [T.Attachment]: {
      verb: RelationshipType.Contains,
      from: { panel: "primary", nested: true },
      to: { panel: "primary", nested: true },
    },
  },
  [T.Person]: {
    [T.Person]: {
      verb: RelationshipType.Related,
      from: { panel: "primary", nested: true },
      to: { panel: "primary", nested: true },
    },
    [T.Location]: {
      verb: RelationshipType.At,
      from: { panel: "secondary", nested: true },
      to: { panel: "secondary", nested: false },
    },
    [T.TimeSpace]: {
      verb: RelationshipType.At,
      from: { panel: "secondary", nested: true },
      to: { panel: "primary", nested: false },
    },
  },
  [T.Location]: {
    [T.Location]: {
      verb: RelationshipType.Near,
      from: { panel: "secondary", nested: false },
      to: { panel: "secondary", nested: false },
    },
    [T.TimeSpace]: {
      verb: RelationshipType.Near,
      from: { panel: "secondary", nested: false },
      to: { panel: "primary", nested: false },
    },
  },
  [T.TimeSpace]: {
    [T.Location]: {
      verb: RelationshipType.Near,
      from: { panel: "primary", nested: false },
      to: { panel: "secondary", nested: false },
    },
    [T.TimeSpace]: {
      verb: RelationshipType.Near,
      from: { panel: "primary", nested: false },
      to: { panel: "primary", nested: false },
    },
  },};

/** the two ends of a pair, in whichever order you hold them */
const endsOf = (
  a: T,
  b: T
): { near: EdgeEnd; far: EdgeEnd; verb: RelationshipType } | null => {
  const forward = EDGE_VIEWS[a]?.[b];
  if (forward) {
    return { near: forward.from, far: forward.to, verb: forward.verb };
  }

  const reverse = EDGE_VIEWS[b]?.[a];
  if (reverse) {
    return { near: reverse.to, far: reverse.from, verb: reverse.verb };
  }

  return null;
};

/** whether `viewer` shows this kind of neighbour at all */
export const showsEdge = (viewer: T, other: T): boolean => {
  const ends = endsOf(viewer, other);
  return !!ends && ends.near.panel !== null;
};

/**
 * Both ends show it. The default, and what you want for anything you would
 * navigate in either direction.
 */
export const isTwoWay = (a: T, b: T): boolean => {
  const ends = endsOf(a, b);
  return !!ends && ends.near.panel !== null && ends.far.panel !== null;
};

/**
 * One end shows it, the other does not - and which one. Returns null when
 * the pair is not an edge, or when it reads from both ends.
 *
 * This is the question the current tables cannot answer without reading
 * VIEWS twice and knowing about `hidden`.
 */
export const oneWayFrom = (a: T, b: T): T | null => {
  const ends = endsOf(a, b);
  if (!ends) {
    return null;
  }

  if (ends.near.panel !== null && ends.far.panel === null) {
    return a;
  }

  if (ends.far.panel !== null && ends.near.panel === null) {
    return b;
  }

  return null;
};

/**
 * ---------------------------------------------------------------------------
 * What this does and does not fix, before anyone adopts it
 *
 * Gains
 *  - one-way edges become a property you can read, rather than an absence you
 *    have to notice. `hidden` exists in VIEWS only because a gap in a list
 *    cannot tell you whether it was meant.
 *  - the two ends of a pair sit on adjacent lines, so an asymmetry is visible
 *    where it is decided instead of in two files' worth of lists.
 *  - EDGES and VIEWS can no longer drift, because they stop being two tables.
 *    The reconciliation test in edges.spec.ts becomes unnecessary rather than
 *    merely passing.
 *
 * Costs
 *  - reading "everything a project shows" means scanning every row for the
 *    type on either side, which is what VIEWS currently hands you directly.
 *    A derived per-entity index would fix it and reintroduce a second shape.
 *  - ordering is lost. viewOrder currently reads the position of a type in
 *    primary/secondary; a pair table has no list to take a position in, so
 *    rank would have to become an explicit field.
 *  - `nests` has no home here. It is a property of an entity, not of a pair,
 *    so VIEWS would not go away entirely - it would shrink to one flag.
 *
 * Open question
 *  - `panel: null` on both ends is representable and meaningless: a link you
 *    can make and nobody ever shows. Either forbid it in a test or make the
 *    type exclude it.
 * ---------------------------------------------------------------------------
 */
