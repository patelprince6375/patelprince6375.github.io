import { useId } from 'react';
import type { Diagram, DiagramNode } from '~/types';
import { BOX, layoutDiagram, type PlacedEdge, type PlacedNode } from '~/utils/diagram-layout';

const boxStyle: Record<NonNullable<DiagramNode['kind']>, string> = {
  external: 'fill-bg-alt stroke-line-strong',
  service: 'fill-card stroke-accent',
  store: 'fill-accent-soft stroke-accent',
};

function NodeBox({ node }: { node: PlacedNode }) {
  const kind = node.kind ?? 'service';
  const middle = node.x + BOX.width / 2;
  return (
    <g>
      <rect
        x={node.x}
        y={node.y}
        width={BOX.width}
        height={BOX.height}
        rx={3}
        strokeWidth={1.25}
        className={boxStyle[kind]}
      />
      {kind === 'store' && (
        <path
          d={`M${node.x} ${node.y + 6}h${BOX.width}`}
          strokeWidth={1.25}
          className="stroke-accent"
        />
      )}
      <text
        x={middle}
        y={node.y + (node.detail ? 27 : 36)}
        textAnchor="middle"
        className="fill-text text-[15.5px] font-semibold"
      >
        {node.label}
      </text>
      {node.detail && (
        <text
          x={middle}
          y={node.y + 46}
          textAnchor="middle"
          className="fill-muted font-mono text-[12px]"
        >
          {node.detail}
        </text>
      )}
    </g>
  );
}

function EdgeLine({ edge, marker }: { edge: PlacedEdge; marker: string }) {
  return (
    <g>
      <polyline
        points={edge.points.map((point) => `${point.x},${point.y}`).join(' ')}
        fill="none"
        strokeWidth={1.25}
        strokeDasharray={edge.async ? '5 4' : undefined}
        markerEnd={`url(#${marker})`}
        className="stroke-muted"
      />
      {edge.labelAt && (
        <text
          x={edge.labelAt.x}
          y={edge.labelAt.y}
          textAnchor={edge.labelAt.anchor}
          className="fill-muted font-mono text-[12px]"
        >
          {edge.label}
        </text>
      )}
    </g>
  );
}

interface Props {
  diagram: Diagram;
  /** Hides the caption where the surrounding layout already provides a title. */
  bare?: boolean;
}

/** Draws a diagram from data. The same information is available as text for screen readers. */
export function ArchitectureDiagram({ diagram, bare }: Props) {
  const id = useId();
  const marker = `${id}-arrow`;
  const { width, height, nodes, edges } = layoutDiagram(diagram);
  const hasAsync = edges.some((edge) => edge.async);

  return (
    <figure className={bare ? '' : 'card overflow-hidden'}>
      <div
        role="region"
        aria-label={`Diagram: ${diagram.title}`}
        tabIndex={0}
        className="sheet-grid overflow-x-auto p-4"
      >
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-labelledby={`${id}-title ${id}-description`}
          className="mx-auto block h-auto w-full"
          style={{ minWidth: width * 0.72, maxWidth: width * 1.1 }}
        >
          <title id={`${id}-title`}>{diagram.title}</title>
          <desc id={`${id}-description`}>{diagram.description}</desc>
          <defs>
            <marker
              id={marker}
              viewBox="0 0 8 8"
              refX={7}
              refY={4}
              markerWidth={7}
              markerHeight={7}
              orient="auto"
            >
              <path d="M0 0.5 7.5 4 0 7.5z" className="fill-muted" />
            </marker>
          </defs>
          {edges.map((edge) => (
            <EdgeLine key={`${edge.from}-${edge.to}`} edge={edge} marker={marker} />
          ))}
          {nodes.map((node) => (
            <NodeBox key={node.id} node={node} />
          ))}
        </svg>
      </div>
      {!bare && (
        <figcaption className="border-t border-line px-4 py-3 text-sm text-muted sm:px-6">
          <span className="font-medium text-text">{diagram.title}.</span> {diagram.description}
          {hasAsync && ' Dashed lines are asynchronous.'}
        </figcaption>
      )}
    </figure>
  );
}
