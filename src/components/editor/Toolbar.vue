<script setup lang="ts">
import { useCanvasStore } from '@/stores/canvasStore'
import { useHistory } from '@/composables/useHistory'

const canvas = useCanvasStore()
const { undo, redo } = useHistory()

const tools = [
  { key: 'select', label: 'Select' },
  { key: 'rect', label: 'Rectangle' },
  { key: 'circle', label: 'Circle' },
  { key: 'text', label: 'Text' },
  { key: 'line', label: 'Line' },
  { key: 'image', label: 'Image' }
] as const

const exportProject = () => {
  const blob = new Blob([canvas.exportJson()], { type: 'application/json' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = 'project.json'
  link.click()
}

const exportPng = () => {
  const stage = document.querySelector('canvas')
  if (!stage) return
  const link = document.createElement('a')
  link.download = 'canvas.png'
  link.href = (stage as HTMLCanvasElement).toDataURL('image/png')
  link.click()
}
</script>

<template>
  <header class="flex h-12 items-center justify-between border-b border-slate-800 bg-slate-950 px-4">
    <div class="flex items-center gap-2">
      <button
        v-for="tool in tools"
        :key="tool.key"
        class="rounded px-2 py-1 text-xs"
        :class="canvas.activeTool === tool.key ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-100'"
        @click="canvas.setActiveTool(tool.key)"
      >
        {{ tool.label }}
      </button>
    </div>
    <div class="flex items-center gap-2 text-xs">
      <button class="rounded bg-slate-800 px-2 py-1" @click="undo">Undo</button>
      <button class="rounded bg-slate-800 px-2 py-1" @click="redo">Redo</button>
      <button class="rounded bg-slate-800 px-2 py-1" @click="exportPng">Export PNG</button>
      <button class="rounded bg-slate-800 px-2 py-1" @click="exportProject">Export JSON</button>
    </div>
  </header>
</template>
