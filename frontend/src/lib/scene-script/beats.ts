import type { SceneVisual } from "./types";

/**
 * How many reveal steps ("beats") a visual has. Beat k means the first k items are on screen;
 * the stage walks from 1 to this number while the tutor talks, so pictures appear in step with
 * the narration instead of all at once.
 */
export function beatCount(visual: SceneVisual): number {
  switch (visual.kind) {
    case "hero":
      return visual.emoji.length + (visual.caption ? 1 : 0);
    case "definition":
      return 2;
    case "pie":
      return Math.max(1, visual.shaded);
    case "bars":
      return visual.items.length;
    case "numberline":
      return visual.marks.length + 1;
    case "steps":
      return visual.lines.length;
    case "flow":
      return visual.nodes.length;
    case "compare":
      return 2 + visual.left.points.length + visual.right.points.length;
    case "table":
      return visual.rows.length + 1;
    case "grid":
      return visual.highlight ? 2 : 1;
    case "shape":
      return 1 + (visual.labels?.length ?? 0);
    case "timeline":
      return visual.events.length;
    case "labelled":
      return 1 + visual.callouts.length;
    case "quiz":
      return visual.options.length + 2;
    case "recap":
      return visual.points.length;
    case "word":
      return visual.pieces.length + 1;
  }
}
