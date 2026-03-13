<script setup lang="ts">
import { onMounted } from 'vue'
import Toolbar from '@/components/editor/Toolbar.vue'
import Sidebar from '@/components/editor/Sidebar.vue'
import Inspector from '@/components/editor/Inspector.vue'
import CanvasStage from '@/components/canvas/CanvasStage.vue'
import { useCanvasStore } from '@/stores/canvasStore'

const canvas = useCanvasStore()

onMounted(() => {
  canvas.initialize()
})
</script>

<template>
  <div class="flex h-full flex-col">
    <Toolbar />
    <main class="flex h-[calc(100%-3rem)]">
      <Sidebar />
      <section class="flex-1 overflow-hidden">
        <CanvasStage />
      </section>
      <Inspector />
    </main>
  </div>
</template>
