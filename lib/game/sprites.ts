export interface SpriteSheet {
  image: HTMLImageElement;
  frameW: number;
  frameH: number;
  loaded: boolean;
}

const cache = new Map<string, SpriteSheet>();

export function loadSheet(src: string, fw: number, fh: number): SpriteSheet {
  if (cache.has(src)) return cache.get(src)!;
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.src = src;
  const s: SpriteSheet = { image: img, frameW: fw, frameH: fh, loaded: false };
  img.onload = () => { s.loaded = true; };
  cache.set(src, s);
  return s;
}

const charSheets: SpriteSheet[] = [];
const monSheets: SpriteSheet[] = [];

export function preloadSprites() {
  for (let i = 1; i <= 25; i++) charSheets.push(loadSheet("/sprites/characters/" + i + ".png", 16, 16));
  for (let i = 1; i <= 22; i++) monSheets.push(loadSheet("/sprites/monsters/" + i + ".png", 16, 16));
}

export function getCharSprite(idx: number): SpriteSheet {
  return charSheets[((idx - 1) % charSheets.length)] || charSheets[0];
}

export function getMonsterSprite(idx: number): SpriteSheet {
  return monSheets[((idx - 1) % monSheets.length)] || monSheets[0];
}

let mapBg: HTMLImageElement | null = null;
export function loadMapBg(): HTMLImageElement {
  if (mapBg) return mapBg;
  mapBg = new Image();
  mapBg.src = "/sprites/tiles/map_base.png";
  return mapBg;
}
