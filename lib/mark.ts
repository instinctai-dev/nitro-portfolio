/** The MN letters on a 44 by 18 grid. Every edge is straight or at 45 degrees, so each grid cell is either a full block or a half one. y points up. */
export type Point = [number, number];

export const M: Point[] = [[0, 0], [0, 18], [4, 18], [9, 13], [14, 18], [18, 18], [18, 0], [14, 0], [14, 9], [9, 4], [4, 9], [4, 0]];
export const N: Point[] = [[22, 0], [22, 18], [26, 18], [40, 4], [40, 18], [44, 18], [44, 0], [40, 0], [26, 14], [26, 0]];
export const COLS = 44;
export const ROWS = 18;

export const markPath = [M, N].map((shape) => "M" + shape.map(([x, y]) => `${x} ${ROWS - y}`).join("L") + "Z").join("");
