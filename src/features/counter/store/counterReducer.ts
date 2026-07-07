import { CounterState, CounterAction } from '../types/counterTypes'

const MAX = 10

function cap<T>(arr: T[]): T[] {
  return arr.length > MAX ? arr.slice(arr.length - MAX) : arr
}

function capLog<T>(arr: T[]): T[] {
  return arr.length > MAX ? arr.slice(arr.length - MAX) : arr
}

export const initialCounterState: CounterState = {
  counter: 0,
  undoStack: [],
  redoStack: [],
  log: [],
}

export function counterReducer(state: CounterState, action: CounterAction): CounterState {
  switch (action.type) {
    case 'INCREMENT': {
      const n = state.counter + 1
      return {
        counter: n,
        undoStack: cap([...state.undoStack, state.counter]),
        redoStack: [],
        log: capLog([...state.log, `Incremented to ${n}`]),
      }
    }
    case 'DECREMENT': {
      const n = state.counter - 1
      return {
        counter: n,
        undoStack: cap([...state.undoStack, state.counter]),
        redoStack: [],
        log: capLog([...state.log, `Decremented to ${n}`]),
      }
    }
    case 'UNDO': {
      if (!state.undoStack.length) return state
      const prev = state.undoStack[state.undoStack.length - 1]
      return {
        counter: prev,
        undoStack: state.undoStack.slice(0, -1),
        redoStack: [...state.redoStack, state.counter],
        log: capLog([...state.log, `Undid action (now ${prev})`]),
      }
    }
    case 'REDO': {
      if (!state.redoStack.length) return state
      const next = state.redoStack[state.redoStack.length - 1]
      return {
        counter: next,
        undoStack: cap([...state.undoStack, state.counter]),
        redoStack: state.redoStack.slice(0, -1),
        log: capLog([...state.log, `Redid action (now ${next})`]),
      }
    }
    default:
      return state
  }
}
