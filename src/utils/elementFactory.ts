import { v4 as uuidv4 } from 'uuid'
import type { EditorElement, ElementType } from '@/types/editor'

const defaults = {
  rotation: 0,
  fill: '#3b82f6',
  stroke: '#0f172a',
  opacity: 1,
  visible: true,
  locked: false
}

export const createElement = (type: ElementType, x = 100, y = 100): EditorElement => {
  const id = uuidv4()
  const base = {
    id,
    type,
    name: `${type}-${id.slice(0, 4)}`,
    x,
    y,
    width: 160,
    height: 100,
    ...defaults
  }

  if (type === 'circle') {
    return { ...base, width: 120, height: 120, fill: '#14b8a6' }
  }
  if (type === 'text') {
    return { ...base, width: 220, height: 56, text: 'Text', fontSize: 28, fill: '#f8fafc', stroke: 'transparent' }
  }
  if (type === 'line') {
    return { ...base, width: 220, height: 4, points: [0, 0, 220, 0], stroke: '#f8fafc', fill: 'transparent' }
  }
  if (type === 'image') {
    return {
      ...base,
      width: 260,
      height: 160,
      src: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=800&q=80'
    }
  }

  return base
}

export const duplicateElement = (element: EditorElement): EditorElement => ({
  ...element,
  id: uuidv4(),
  name: `${element.name}-copy`,
  x: element.x + 24,
  y: element.y + 24
})
