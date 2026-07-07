export interface CounterState {
  counter: number
  undoStack: number[]
  redoStack: number[]
  log: string[]
}

export type CounterAction =
  | { type: 'INCREMENT' }
  | { type: 'DECREMENT' }
  | { type: 'UNDO' }
  | { type: 'REDO' }
