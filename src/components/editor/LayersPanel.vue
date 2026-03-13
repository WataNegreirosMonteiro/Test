<script setup lang="ts">
import { useCanvasStore } from '@/stores/canvasStore'
import { useSelectionStore } from '@/stores/selectionStore'

const canvas = useCanvasStore()
const selection = useSelectionStore()

const bringForward = (id: string) => {
  const index = canvas.elements.findIndex((el) => el.id === id)
  canvas.reorderElement(id, Math.min(canvas.elements.length - 1, index + 1))
}

const sendBackward = (id: string) => {
  const index = canvas.elements.findIndex((el) => el.id === id)
  canvas.reorderElement(id, Math.max(0, index - 1))
}
</script>

<template>
  <aside class="h-full w-64 border-r border-slate-800 bg-slate-950 p-3">
    <h2 class="mb-3 text-xs font-semibold uppercase text-slate-400">Layers</h2>
    <div class="space-y-2">
      <div
        v-for="element in [...canvas.elements].reverse()"
        :key="element.id"
        class="rounded border border-slate-800 p-2 text-xs"
        :class="selection.selectedIds.includes(element.id) ? 'bg-slate-800' : 'bg-slate-900'"
      >
        <button class="w-full text-left" @click="selection.select(element.id)">
          {{ element.name }}
        </button>
        <div class="mt-2 flex gap-1">
          <button class="rounded bg-slate-700 px-2 py-1" @click="canvas.toggleVisibility(element.id)">
            {{ element.visible ? 'Hide' : 'Show' }}
          </button>
          <button class="rounded bg-slate-700 px-2 py-1" @click="canvas.toggleLock(element.id)">
            {{ element.locked ? 'Unlock' : 'Lock' }}
          </button>
          <button class="rounded bg-slate-700 px-2 py-1" @click="bringForward(element.id)">Up</button>
          <button class="rounded bg-slate-700 px-2 py-1" @click="sendBackward(element.id)">Down</button>
        </div>
      </div>
    </div>
  </aside>
</template>
