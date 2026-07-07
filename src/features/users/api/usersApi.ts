import { User } from '../types/usersTypes'

export async function fetchUsers(signal?: AbortSignal): Promise<User[]> {
  const res = await fetch('https://jsonplaceholder.typicode.com/users', { signal })
  if (!res.ok) {
    throw new Error(`Server error (${res.status})`)
  }
  return res.json()
}
