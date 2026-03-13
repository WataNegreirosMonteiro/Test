<script setup lang="ts">
import { computed, ref } from 'vue'
import { useCanvasStore } from '@/stores/canvasStore'
import { useSelectionStore } from '@/stores/selectionStore'
import { useCanvasZoom } from '@/composables/useCanvasZoom'
import { useShortcuts } from '@/composables/useShortcuts'
import { screenToCanvas } from '@/utils/geometry'
import CanvasLayer from './CanvasLayer.vue'

const canvas = useCanvasStore()
const selection = useSelectionStore()
const { zoomBy } = useCanvasZoom()
const { panning } = useShortcuts()
const stageRef = ref()
const dragging = ref(false)

const stageConfig = computed(() => ({
  width: window.innerWidth - 560,
  height: window.innerHeight - 48,
  x: canvas.canvas.x,
  y: canvas.canvas.y,
  scaleX: canvas.canvas.scale,
  scaleY: canvas.canvas.scale,
  draggable: dragging.value || panning.value
}))

const onWheel = (event: any) => {
  event.evt.preventDefault()
  const stage = stageRef.value.getNode()
  const pointer = stage.getPointerPosition()
  if (!pointer) return
  zoomBy(event.evt.deltaY > 0 ? -0.1 : 0.1, pointer)
}

const onMouseDown = (event: any) => {
  if (event.evt.button === 1 || panning.value) {
    dragging.value = true
    return
  }

  if (event.target === event.target.getStage()) {
    if (canvas.activeTool !== 'select') {
      const pointer = event.target.getStage().getPointerPosition()
      if (!pointer) return
      const point = screenToCanvas(pointer, canvas.canvas)
      canvas.addElement(canvas.activeTool, point.x, point.y)
      canvas.setActiveTool('select')
      return
    }
    selection.clearSelection()
  }
}

const onMouseUp = () => {
  dragging.value = false
}

const onDragEnd = (event: any) => {
  canvas.setCanvas({ x: event.target.x(), y: event.target.y() })
}
</script>

<template>
  <div class="h-full w-full bg-slate-900">
    <v-stage
      ref="stageRef"
      :config="stageConfig"
      @wheel="onWheel"
      @mousedown="onMouseDown"
      @mouseup="onMouseUp"
      @dragend="onDragEnd"
    >
      <v-layer>
        <v-rect :config="{ x: -5000, y: -5000, width: 10000, height: 10000, fill: '#0f172a' }" />
      </v-layer>
      <CanvasLayer />
    </v-stage>
  </div>
</template>
