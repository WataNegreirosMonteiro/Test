<script setup lang="ts">
import { computed } from 'vue'
import { useCanvasStore } from '@/stores/canvasStore'
import { useSelection } from '@/composables/useSelection'

const canvas = useCanvasStore()
const { primaryElement } = useSelection()

const editable = computed(() => primaryElement.value)
const fields = ['x', 'y', 'width', 'height', 'rotation', 'opacity', 'fill', 'stroke'] as const

const readValue = (field: (typeof fields)[number]) => {
  if (!editable.value) return ''
  return editable.value[field]
}

const update = (key: string, value: string) => {
  if (!editable.value) return
  const parsed = ['fill', 'stroke', 'text'].includes(key) ? value : Number(value)
  canvas.pushHistory()
  canvas.updateElement(editable.value.id, { [key]: Number.isNaN(parsed) ? value : parsed } as never)
}
</script>

<template>
  <aside class="h-full w-72 border-l border-slate-800 bg-slate-950 p-3 text-xs">
    <h2 class="mb-3 text-xs font-semibold uppercase text-slate-400">Inspector</h2>
    <div v-if="editable" class="space-y-2">
      <label v-for="field in fields" :key="field" class="block">
        <span class="mb-1 block text-slate-400">{{ field }}</span>
        <input
          class="w-full rounded border border-slate-700 bg-slate-900 px-2 py-1"
          :type="field === 'fill' || field === 'stroke' ? 'color' : 'number'"
          :value="readValue(field)"
          @input="update(field, ($event.target as HTMLInputElement).value)"
        />
      </label>
      <label v-if="editable.type === 'text'" class="block">
        <span class="mb-1 block text-slate-400">fontSize</span>
        <input
          class="w-full rounded border border-slate-700 bg-slate-900 px-2 py-1"
          type="number"
          :value="editable.fontSize"
          @input="update('fontSize', ($event.target as HTMLInputElement).value)"
        />
      </label>
    </div>
    <p v-else class="text-slate-500">Select an element to edit properties.</p>
  </aside>
</template>
