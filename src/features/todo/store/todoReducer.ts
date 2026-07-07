import { TodoItemType, TodoAction } from '../types/todoTypes'

export function todoReducer(state: TodoItemType[], action: TodoAction): TodoItemType[] {
  switch (action.type) {
    case 'LOAD':
      return action.todos
    case 'ADD':
      return [
        {
          id: Date.now().toString(),
          title: action.title.trim(),
          isCompleted: false,
          createdAt: new Date(),
        },
        ...state,
      ]
    case 'TOGGLE':
      return state.map(t => (t.id === action.id ? { ...t, isCompleted: !t.isCompleted } : t))
    case 'DELETE':
      return state.filter(t => t.id !== action.id)
    case 'UNDO_DELETE': {
      const next = [...state]
      next.splice(Math.min(Math.max(action.index, 0), next.length), 0, action.item)
      return next
    }
    default:
      return state
  }
}
