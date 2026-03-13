import { storeToRefs } from 'pinia'
import { computed } from 'vue'
import { useCanvasStore } from '@/stores/canvasStore'
import { useSelectionStore } from '@/stores/selectionStore'

export const useSelection = () => {
  const canvas = useCanvasStore()
  const selection = useSelectionStore()
  const { selectedIds } = storeToRefs(selection)

  const selectedElements = computed(() =>
    canvas.elements.filter((element) => selectedIds.value.includes(element.id))
  )

  return {
    selectedIds,
    selectedElements,
    primaryElement: computed(() => selectedElements.value[0])
  }
}
