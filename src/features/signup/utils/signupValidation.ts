export const validateName = (v: string) => {
  if (!v.trim()) return 'Name is required'
  if (v.trim().length < 3) return 'Name must be at least 3 characters'
  return null
}

export const validateEmail = (v: string) => {
  if (!v.trim()) return 'Email is required'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())) return 'Please enter a valid email address'
  return null
}

export const validatePassword = (v: string) => {
  if (!v) return 'Password is required'
  if (v.length < 8) return 'Password must be at least 8 characters'
  if (!/[0-9]/.test(v)) return 'Password must contain at least 1 number'
  return null
}

export const validateConfirm = (v: string, pw: string) => {
  if (!v) return 'Please confirm your password'
  if (v !== pw) return 'Passwords do not match'
  return null
}
