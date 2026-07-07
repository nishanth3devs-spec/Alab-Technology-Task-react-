import AsyncStorage from '@react-native-async-storage/async-storage'
import { TodoItemType } from '../types/todoTypes'

const STORAGE_KEY = 'todo_items_list'

export async function loadTodos(): Promise<TodoItemType[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw).map((t: any) => ({
      ...t,
      createdAt: new Date(t.createdAt),
    }))
  } catch {
    return []
  }
}

export async function saveTodos(todos: TodoItemType[]): Promise<void> {
  try {
    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(todos.map(t => ({ ...t, createdAt: t.createdAt.toISOString() })))
    )
  } catch {}
}
