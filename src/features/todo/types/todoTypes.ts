export interface TodoItemType {
  id: string
  title: string
  isCompleted: boolean
  createdAt: Date
}

export type TodoAction =
  | { type: 'LOAD'; todos: TodoItemType[] }
  | { type: 'ADD'; title: string }
  | { type: 'TOGGLE'; id: string }
  | { type: 'DELETE'; id: string }
  | { type: 'UNDO_DELETE'; item: TodoItemType; index: number }
