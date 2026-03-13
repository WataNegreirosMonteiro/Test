import { defineStore } from 'pinia'
import { createElement, duplicateElement } from '@/utils/elementFactory'
import type { CanvasState, EditorElement, ElementType, ToolType } from '@/types/editor'
import { useHistoryStore } from './historyStore'

const LOCAL_STORAGE_KEY = 'figma-like-editor-state'

interface PersistedState {
  elements: EditorElement[]
  canvas: CanvasState
}

export const useCanvasStore = defineStore('canvas', {
  state: () => ({
    elements: [] as EditorElement[],
    canvas: { x: 0, y: 0, scale: 1 } as CanvasState,
    activeTool: 'select' as ToolType
  }),
  actions: {
    initialize() {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as PersistedState
        this.elements = parsed.elements
        this.canvas = parsed.canvas
        return
      }
      this.elements = [createElement('rect', 120, 120), createElement('text', 380, 180)]
    },
    persist() {
      localStorage.setItem(
        LOCAL_STORAGE_KEY,
        JSON.stringify({
          elements: this.elements,
          canvas: this.canvas
        })
      )
    },
    setActiveTool(tool: ToolType) {
      this.activeTool = tool
    },
    pushHistory() {
      const history = useHistoryStore()
      history.record(this.elements)
    },
    addElement(type: ElementType, x = 100, y = 100) {
      this.pushHistory()
      this.elements.push(createElement(type, x, y))
      this.persist()
    },
    updateElement(id: string, partial: Partial<EditorElement>) {
      const element = this.elements.find((item) => item.id === id)
      if (!element) {
        return
      }
      Object.assign(element, partial)
      this.persist()
    },
    updateElements(ids: string[], partial: Partial<EditorElement>) {
      ids.forEach((id) => this.updateElement(id, partial))
      this.persist()
    },
    commitElementsUpdate(ids: string[], partialById: Record<string, Partial<EditorElement>>) {
      this.pushHistory()
      ids.forEach((id) => {
        const element = this.elements.find((item) => item.id === id)
        if (element) {
          Object.assign(element, partialById[id])
        }
      })
      this.persist()
    },
    removeElements(ids: string[]) {
      if (!ids.length) {
        return
      }
      this.pushHistory()
      this.elements = this.elements.filter((element) => !ids.includes(element.id))
      this.persist()
    },
    duplicateElements(ids: string[]) {
      if (!ids.length) {
        return
      }
      this.pushHistory()
      const copies = this.elements.filter((element) => ids.includes(element.id)).map(duplicateElement)
      this.elements.push(...copies)
      this.persist()
      return copies.map((copy) => copy.id)
    },
    reorderElement(id: string, targetIndex: number) {
      const index = this.elements.findIndex((el) => el.id === id)
      if (index < 0 || targetIndex < 0 || targetIndex >= this.elements.length) {
        return
      }
      this.pushHistory()
      const [item] = this.elements.splice(index, 1)
      this.elements.splice(targetIndex, 0, item)
      this.persist()
    },
    toggleVisibility(id: string) {
      const item = this.elements.find((el) => el.id === id)
      if (!item) return
      this.pushHistory()
      item.visible = !item.visible
      this.persist()
    },
    toggleLock(id: string) {
      const item = this.elements.find((el) => el.id === id)
      if (!item) return
      this.pushHistory()
      item.locked = !item.locked
      this.persist()
    },
    setCanvas(partial: Partial<CanvasState>) {
      this.canvas = { ...this.canvas, ...partial }
      this.persist()
    },
    setElements(elements: EditorElement[]) {
      this.elements = elements
      this.persist()
    },
    clear() {
      this.pushHistory()
      this.elements = []
      this.persist()
    },
    exportJson() {
      return JSON.stringify({ elements: this.elements, canvas: this.canvas }, null, 2)
    }
  }
})
