import { defineStore } from 'pinia'

export const useSelectionStore = defineStore('selection', {
  state: () => ({
    selectedIds: [] as string[]
  }),
  getters: {
    primaryId: (state) => state.selectedIds[0]
  },
  actions: {
    select(id: string, additive = false) {
      if (additive) {
        this.selectedIds = this.selectedIds.includes(id)
          ? this.selectedIds.filter((selectedId) => selectedId !== id)
          : [...this.selectedIds, id]
        return
      }
      this.selectedIds = [id]
    },
    selectMany(ids: string[]) {
      this.selectedIds = [...new Set(ids)]
    },
    clearSelection() {
      this.selectedIds = []
    }
  }
})
