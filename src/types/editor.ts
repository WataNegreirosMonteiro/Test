export type ElementType = 'rect' | 'circle' | 'text' | 'line' | 'image'

export interface BaseElement {
  id: string
  type: ElementType
  name: string
  x: number
  y: number
  width: number
  height: number
  rotation: number
  fill: string
  stroke: string
  opacity: number
  visible: boolean
  locked: boolean
}

export interface EditorTextElement extends BaseElement {
  type: 'text'
  text: string
  fontSize: number
}

export interface EditorLineElement extends BaseElement {
  type: 'line'
  points: number[]
}

export interface EditorImageElement extends BaseElement {
  type: 'image'
  src: string
}

export type EditorElement =
  | BaseElement
  | EditorTextElement
  | EditorLineElement
  | EditorImageElement

export interface CanvasState {
  x: number
  y: number
  scale: number
}

export type ToolType = 'select' | 'rect' | 'circle' | 'text' | 'line' | 'image'
