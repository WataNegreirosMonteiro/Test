import { useCanvasStore } from '@/stores/canvasStore'
import { clampScale } from '@/utils/geometry'

export const useCanvasZoom = () => {
  const canvas = useCanvasStore()

  const zoomBy = (delta: number, point: { x: number; y: number }) => {
    const oldScale = canvas.canvas.scale
    const newScale = clampScale(oldScale + delta)
    const scaleRatio = newScale / oldScale

    canvas.setCanvas({
      x: point.x - (point.x - canvas.canvas.x) * scaleRatio,
      y: point.y - (point.y - canvas.canvas.y) * scaleRatio,
      scale: newScale
    })
  }

  const centerCanvas = () => canvas.setCanvas({ x: 0, y: 0, scale: 1 })

  return { zoomBy, centerCanvas }
}
