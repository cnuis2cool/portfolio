"use client";

import { useState } from "react";

type Shape = { code: string | null; name: string; d: string };

export function WorldMap({
  shapes,
  visited,
  width,
  height,
}: {
  shapes: Shape[];
  visited: string[];
  width: number;
  height: number;
}) {
  const set = new Set(visited);
  const [hover, setHover] = useState<{ name: string; visited: boolean; x: number; y: number } | null>(null);

  return (
    <div className="relative" onMouseLeave={() => setHover(null)}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full"
        role="img"
        aria-label={`World map highlighting ${visited.length} visited countries`}
      >
        {shapes.map((s, i) => {
          const isVisited = !!s.code && set.has(s.code);
          return (
            <path
              key={`${s.code ?? s.name}-${i}`}
              d={s.d}
              className="cursor-default stroke-bg transition-[fill,opacity] duration-200 hover:opacity-80"
              strokeWidth={0.6}
              style={{ fill: isVisited ? "var(--land-visited)" : "var(--land)" }}
              onMouseMove={(e) => {
                const box = (e.currentTarget.ownerSVGElement as SVGSVGElement).getBoundingClientRect();
                setHover({ name: s.name, visited: isVisited, x: e.clientX - box.left, y: e.clientY - box.top });
              }}
            />
          );
        })}
      </svg>
      {hover && (
        <div
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+12px)] whitespace-nowrap rounded-lg border border-line bg-card px-2.5 py-1.5 text-xs shadow-lg"
          style={{ left: hover.x, top: hover.y }}
        >
          <span className="font-medium">{hover.name}</span>
          {hover.visited && <span className="ml-1.5 text-accent">· visited</span>}
        </div>
      )}
    </div>
  );
}
