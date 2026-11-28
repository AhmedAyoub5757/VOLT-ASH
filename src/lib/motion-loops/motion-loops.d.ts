export const TEMPLATE: {
  render: (rc: {
    ctx: CanvasRenderingContext2D;
    t: number;
    width: number;
    height: number;
    params: Record<string, unknown>;
    images: (HTMLImageElement | undefined)[];
    background: null;
  }) => void;
  [key: string]: unknown;
};