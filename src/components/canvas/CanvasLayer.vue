<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import CanvasElement from './CanvasElement.vue'
import { useCanvasStore } from '@/stores/canvasStore'
import { useSelectionStore } from '@/stores/selectionStore'

const canvas = useCanvasStore()
const selection = useSelectionStore()
const { elements } = storeToRefs(canvas)
const transformerRef = ref()

watch(
  () => selection.selectedIds,
  async () => {
    await nextTick()
    const transformer = transformerRef.value?.getNode?.()
    if (!transformer) return
    const stage = transformer.getStage()
    const nodes = selection.selectedIds
      .map((id) => stage.findOne(`#${id}`))
      .filter(Boolean)
    transformer.nodes(nodes)
    transformer.getLayer()?.batchDraw()
  },
  { deep: true }
)

const onSelect = (id: string, event: MouseEvent) => {
  if (event.shiftKey) {
    selection.select(id, true)
    return
  }
  selection.select(id)
}

const onDragEnd = (id: string, event: any) => {
  const node = event.target
  canvas.pushHistory()
  canvas.updateElement(id, {
    x: node.x(),
    y: node.y()
  })
}

const onTransformEnd = (id: string, event: any) => {
  const node = event.target
  const scaleX = node.scaleX()
  const scaleY = node.scaleY()

  canvas.pushHistory()
  canvas.updateElement(id, {
    x: node.x(),
    y: node.y(),
    rotation: node.rotation(),
    width: Math.max(20, node.width() * scaleX),
    height: Math.max(20, node.height() * scaleY)
  })

  node.scaleX(1)
  node.scaleY(1)
}
</script>

<template>
  <v-layer>
    <CanvasElement
      v-for="el in elements"
      :id="el.id"
      :key="el.id"
      :element="el"
      :selected="selection.selectedIds.includes(el.id)"
      @select="onSelect(el.id, $event)"
      @dragend="onDragEnd(el.id, $event)"
      @transformend="onTransformEnd(el.id, $event)"
    />
    <v-transformer
      ref="transformerRef"
      :config="{
        rotateEnabled: true,
        keepRatio: false,
        enabledAnchors: ['top-left', 'top-right', 'bottom-left', 'bottom-right']
      }"
    />
  </v-layer>
</template>
