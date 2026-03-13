import { useCanvasStore } from '@/stores/canvasStore'
import { useHistoryStore } from '@/stores/historyStore'

export const useHistory = () => {
  const canvas = useCanvasStore()
  const history = useHistoryStore()

  const undo = () => {
    const restored = history.undo(canvas.elements)
    if (restored) {
      canvas.setElements(restored)
    }
  }

  const redo = () => {
    const restored = history.redo(canvas.elements)
    if (restored) {
      canvas.setElements(restored)
    }
  }

  return { undo, redo }
}
