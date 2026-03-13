import { defineStore } from 'pinia'
import type { EditorElement } from '@/types/editor'

interface Snapshot {
  elements: EditorElement[]
}

export const useHistoryStore = defineStore('history', {
  state: () => ({
    undoStack: [] as Snapshot[],
    redoStack: [] as Snapshot[]
  }),
  actions: {
    record(elements: EditorElement[]) {
      this.undoStack.push({ elements: structuredClone(elements) })
      if (this.undoStack.length > 200) {
        this.undoStack.shift()
      }
      this.redoStack = []
    },
    undo(currentElements: EditorElement[]) {
      const previous = this.undoStack.pop()
      if (!previous) {
        return null
      }
      this.redoStack.push({ elements: structuredClone(currentElements) })
      return structuredClone(previous.elements)
    },
    redo(currentElements: EditorElement[]) {
      const next = this.redoStack.pop()
      if (!next) {
        return null
      }
      this.undoStack.push({ elements: structuredClone(currentElements) })
      return structuredClone(next.elements)
    }
  }
})
