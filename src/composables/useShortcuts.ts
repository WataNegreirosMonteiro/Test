import hotkeys from 'hotkeys-js'
import { onMounted, onUnmounted, ref } from 'vue'
import { useCanvasStore } from '@/stores/canvasStore'
import { useSelectionStore } from '@/stores/selectionStore'
import { useHistory } from './useHistory'

export const useShortcuts = () => {
  const canvas = useCanvasStore()
  const selection = useSelectionStore()
  const { undo, redo } = useHistory()
  const panning = ref(false)

  const onKeyUp = (event: KeyboardEvent) => {
    if (event.code === 'Space') {
      panning.value = false
    }
  }

  onMounted(() => {
    hotkeys('del,backspace', (event) => {
      event.preventDefault()
      canvas.removeElements(selection.selectedIds)
      selection.clearSelection()
    })
    hotkeys('ctrl+z,command+z', (event) => {
      event.preventDefault()
      undo()
    })
    hotkeys('ctrl+shift+z,command+shift+z', (event) => {
      event.preventDefault()
      redo()
    })
    hotkeys('ctrl+d,command+d', (event) => {
      event.preventDefault()
      const ids = canvas.duplicateElements(selection.selectedIds)
      if (ids?.length) selection.selectMany(ids)
    })
    hotkeys('space', (event) => {
      event.preventDefault()
      panning.value = true
    })
    window.addEventListener('keyup', onKeyUp)
  })

  onUnmounted(() => {
    hotkeys.unbind('del,backspace')
    hotkeys.unbind('ctrl+z,command+z')
    hotkeys.unbind('ctrl+shift+z,command+shift+z')
    hotkeys.unbind('ctrl+d,command+d')
    hotkeys.unbind('space')
    window.removeEventListener('keyup', onKeyUp)
  })

  return { panning }
}
