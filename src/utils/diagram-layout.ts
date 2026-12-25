import type { Diagram, DiagramEdge, DiagramNode } from '~/types';

export const BOX = { width: 176, height: 60 };
const GAP = { x: 80, y: 50 };
const MARGIN = 14;

interface Point {
  x: number;
  y: number;
}

export interface PlacedNode extends DiagramNode, Point {}

export interface PlacedEdge extends DiagramEdge {
  points: Point[];
  labelAt: (Point & { anchor: 'middle' | 'start' }) | null;
}

export interface DiagramLayout {
  width: number;
  height: number;
  nodes: PlacedNode[];
  edges: PlacedEdge[];
}

const centre = (node: PlacedNode): Point => ({
  x: node.x + BOX.width / 2,
  y: node.y + BOX.height / 2,
});

/** The point where a line heading along one axis leaves (or enters) a box. */
function edgeOfBox(node: PlacedNode, axis: 'x' | 'y', direction: number): Point {
  const point = centre(node);
  const half = axis === 'x' ? BOX.width / 2 : BOX.height / 2;
  return { ...point, [axis]: point[axis] + Math.sign(direction) * half };
}

/** Straight line when aligned, otherwise a single right-angle bend. */
function route(from: PlacedNode, to: PlacedNode, leave: DiagramEdge['leave']): Point[] {
  const dx = to.col - from.col;
  const dy = to.row - from.row;
  if (dy === 0) return [edgeOfBox(from, 'x', dx), edgeOfBox(to, 'x', -dx)];
  if (dx === 0) return [edgeOfBox(from, 'y', dy), edgeOfBox(to, 'y', -dy)];
  if (leave === 'vertical') {
    return [
      edgeOfBox(from, 'y', dy),
      { x: centre(from).x, y: centre(to).y },
      edgeOfBox(to, 'x', -dx),
    ];
  }
  return [
    edgeOfBox(from, 'x', dx),
    { x: centre(to).x, y: centre(from).y },
    edgeOfBox(to, 'y', -dy),
  ];
}

/** Horizontal labels sit above the line in the gap beside the source; vertical ones to its right. */
function placeLabel([start, next]: Point[]): PlacedEdge['labelAt'] {
  if (!start || !next) return null;
  if (start.y === next.y) {
    const direction = Math.sign(next.x - start.x);
    return { x: start.x + (direction * GAP.x) / 2, y: start.y - 8, anchor: 'middle' };
  }
  const direction = Math.sign(next.y - start.y);
  return { x: start.x + 9, y: start.y + (direction * GAP.y) / 2 + 4, anchor: 'start' };
}

export function layoutDiagram(diagram: Diagram): DiagramLayout {
  const nodes = diagram.nodes.map((node) => ({
    ...node,
    x: MARGIN + node.col * (BOX.width + GAP.x),
    y: MARGIN + node.row * (BOX.height + GAP.y),
  }));
  const byId = new Map(nodes.map((node) => [node.id, node]));

  const edges = diagram.edges.map((edge) => {
    const from = byId.get(edge.from);
    const to = byId.get(edge.to);
    if (!from || !to) throw new Error(`Unknown node in edge ${edge.from} -> ${edge.to}`);
    const points = route(from, to, edge.leave);
    return { ...edge, points, labelAt: edge.label ? placeLabel(points) : null };
  });

  const columns = Math.max(...nodes.map((node) => node.col)) + 1;
  const rows = Math.max(...nodes.map((node) => node.row)) + 1;
  return {
    width: 2 * MARGIN + columns * BOX.width + (columns - 1) * GAP.x,
    height: 2 * MARGIN + rows * BOX.height + (rows - 1) * GAP.y,
    nodes,
    edges,
  };
}
