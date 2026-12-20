import "server-only";
import { countryName } from "./countries";
import { MAP_HEIGHT, MAP_WIDTH, WORLD_SHAPES_JSON } from "./world-shapes.generated";

export type MapShape = { code: string | null; name: string; d: string };
export { MAP_HEIGHT, MAP_WIDTH };

let cached: MapShape[] | null = null;

export function worldShapes(): MapShape[] {
  cached ??= (JSON.parse(WORLD_SHAPES_JSON) as MapShape[]).map((s) => ({
    ...s,
    name: s.code ? countryName(s.code) : s.name,
  }));
  return cached;
}
