export type MineBlocks = {
  resize(side: number, ratio: number): void;
  render(view: { index: number; scale: number; phi: number; theta: number; distance: number }): void;
  dispose(): void;
};
export function createMineBlocks(canvas: HTMLCanvasElement, urls: string[]): Promise<MineBlocks>;
