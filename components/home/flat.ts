import { smooth, span } from "@/lib/gl";
import { OPEN } from "@/lib/stage";
import type { Scene } from "./loader-scene";

/**
 * The opening for phones where WebGL is switched off, such as an iPhone in Lockdown Mode.
 * Same loader and same moments, drawn from pictures: two of the real wall, and the two portraits.
 */
const WALL = (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/intro/wall.webp";
const LETTERS = (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/intro/wall-mn.webp";
/** The wall is this many blocks wide in the pictures. */
const ACROSS = 12.6 / 0.27;

const load = async (src: string) => {
  const img = new Image();
  img.src = src;
  await img.decode();
  return img;
};

/** The pictures are made for upright screens; anything else opens without the wall. */
export async function flatWall(canvas: HTMLCanvasElement): Promise<Scene | null> {
  if (innerWidth > innerHeight) return null;
  const pictures = await Promise.all([load(WALL), load(LETTERS)]);
  const cx = canvas.getContext("2d");
  if (!cx) return null;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const W = (canvas.width = Math.round(canvas.clientWidth * dpr));
  const H = (canvas.height = Math.round(canvas.clientHeight * dpr));
  // Sized once, so that every block is copied pixel for pixel and leaves no seams.
  const [wall, letters] = pictures.map((img) => {
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const k = Math.max(W / img.width, H / img.height);
    c.getContext("2d")!.drawImage(img, (W - img.width * k) / 2, (H - img.height * k) / 2, img.width * k, img.height * k);
    return c;
  });

  const cell = W / ACROSS;
  const cols = Math.ceil(ACROSS / 2);
  const rows = Math.ceil(H / cell / 2);
  const far = Math.hypot(cols, rows);
  const edge = (i: number, size: number) => Math.round(size / 2 + i * cell);
  const blocks: { x: number; y: number; w: number; h: number; rise: number; fall: number; up: boolean; gone: boolean }[] = [];
  for (let i = -cols; i < cols; i++)
    for (let j = -rows; j < rows; j++) {
      const x = edge(i, W);
      const y = edge(j, H);
      blocks.push({
        x,
        y,
        w: edge(i + 1, W) - x,
        h: edge(j + 1, H) - y,
        rise: 0.34 + 1.42 * span(i + 0.5, -19, 38) + Math.random() * 0.17,
        fall: OPEN + (Math.hypot(i + 0.5, j + 0.5) / far) * 0.66 + Math.random() * 0.12,
        up: Math.abs(j + 0.5) > 18, // no letter reaches this far
        gone: false,
      });
    }

  let lit = false;
  return {
    draw(t) {
      if (!lit) {
        const light = smooth(span(t, 0, 0.45));
        cx.globalAlpha = 1;
        cx.fillStyle = "#0b0a13";
        cx.fillRect(0, 0, W, H);
        cx.globalAlpha = light;
        cx.drawImage(wall, 0, 0);
        lit = light === 1;
        if (!lit) return;
      }
      // Only the blocks that change are drawn again.
      for (const b of blocks) {
        if (!b.up && t > b.rise) {
          b.up = t > b.rise + 0.3;
          cx.globalAlpha = b.up ? 1 : 0.3;
          cx.drawImage(letters, b.x, b.y, b.w, b.h, b.x, b.y, b.w, b.h);
        }
        if (!b.gone && t > b.fall) {
          const left = 1 - smooth(span(t, b.fall + 0.1, 0.4));
          const w = Math.round(b.w * left);
          const h = Math.round(b.h * left);
          cx.clearRect(b.x, b.y, b.w, b.h);
          b.gone = !w || !h;
          if (b.gone) continue;
          const x = b.x + ((b.w - w) >> 1);
          const y = b.y + ((b.h - h) >> 1);
          cx.globalAlpha = 1;
          cx.drawImage(letters, x, y, w, h, x, y, w, h);
        }
      }
    },
    ease() {},
    dispose() {},
  };
}
