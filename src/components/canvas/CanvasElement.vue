<script setup lang="ts">
import { computed } from 'vue'
import type { EditorElement } from '@/types/editor'

const props = defineProps<{
  element: EditorElement
  selected: boolean
}>()

const imageConfig = computed(() => ({
  id: props.element.id,
  x: props.element.x,
  y: props.element.y,
  width: props.element.width,
  height: props.element.height,
  rotation: props.element.rotation,
  opacity: props.element.opacity,
  visible: props.element.visible,
  draggable: !props.element.locked,
  stroke: props.selected ? '#22d3ee' : props.element.stroke
}))

const imageObj = new window.Image()
if (props.element.type === 'image' && 'src' in props.element) {
  imageObj.src = props.element.src
}

const emit = defineEmits<{
  select: [event: MouseEvent]
  dragend: [event: any]
  transformend: [event: any]
}>()
</script>

<template>
  <v-rect
    v-if="element.type === 'rect'"
    :config="{ ...imageConfig, fill: element.fill, cornerRadius: 4 }"
    @click="emit('select', $event.evt)"
    @tap="emit('select', $event.evt)"
    @dragend="emit('dragend', $event)"
    @transformend="emit('transformend', $event)"
  />
  <v-circle
    v-else-if="element.type === 'circle'"
    :config="{ ...imageConfig, radius: element.width / 2, x: element.x + element.width / 2, y: element.y + element.height / 2, fill: element.fill }"
    @click="emit('select', $event.evt)"
    @tap="emit('select', $event.evt)"
    @dragend="emit('dragend', $event)"
    @transformend="emit('transformend', $event)"
  />
  <v-text
    v-else-if="element.type === 'text'"
    :config="{ ...imageConfig, text: element.text, fontSize: element.fontSize, fill: element.fill }"
    @click="emit('select', $event.evt)"
    @tap="emit('select', $event.evt)"
    @dragend="emit('dragend', $event)"
    @transformend="emit('transformend', $event)"
  />
  <v-line
    v-else-if="element.type === 'line'"
    :config="{ ...imageConfig, points: element.points, stroke: element.stroke, strokeWidth: 3 }"
    @click="emit('select', $event.evt)"
    @tap="emit('select', $event.evt)"
    @dragend="emit('dragend', $event)"
    @transformend="emit('transformend', $event)"
  />
  <v-image
    v-else
    :config="{ ...imageConfig, image: imageObj }"
    @click="emit('select', $event.evt)"
    @tap="emit('select', $event.evt)"
    @dragend="emit('dragend', $event)"
    @transformend="emit('transformend', $event)"
  />
</template>
