import type { CanvasState } from '@/types/editor'

export const screenToCanvas = (
  position: { x: number; y: number },
  canvas: CanvasState
): { x: number; y: number } => ({
  x: (position.x - canvas.x) / canvas.scale,
  y: (position.y - canvas.y) / canvas.scale
})

export const clampScale = (value: number, min = 0.2, max = 4) => Math.min(max, Math.max(min, value))
