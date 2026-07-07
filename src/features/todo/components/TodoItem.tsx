import { View, Text, TouchableOpacity } from 'react-native'
import { makeStyles } from '../styles/todoStyles'
import { TodoItemType } from '../types/todoTypes'

interface TodoItemProps {
  item: TodoItemType
  onToggle: () => void
  onDelete: () => void
  colors: any
}

function formatTime(date: Date) {
  const h = date.getHours(), m = date.getMinutes().toString().padStart(2, '0')
  const ampm = h >= 12 ? 'PM' : 'AM'
  return `${h % 12 || 12}:${m} ${ampm}`
}

export default function TodoItem({ item, onToggle, onDelete, colors }: TodoItemProps) {
  const s = makeStyles(colors)

  return (
    <View style={[s.todoItem, { borderBottomColor: colors.border }]}>
      <TouchableOpacity
        style={[s.checkbox, { borderColor: item.isCompleted ? colors.primary : colors.borderStrong, backgroundColor: item.isCompleted ? colors.primary : 'transparent' }]}
        onPress={onToggle} activeOpacity={0.7}
      >
        {item.isCompleted && <Text style={s.checkmark}>✓</Text>}
      </TouchableOpacity>
      <View style={s.todoBody}>
        <Text
          style={[s.todoTitle, { color: item.isCompleted ? colors.onSurfaceVariant : colors.onSurface, textDecorationLine: item.isCompleted ? 'line-through' : 'none', opacity: item.isCompleted ? 0.5 : 1 }]}
          numberOfLines={3}
        >
          {item.title}
        </Text>
        <Text style={[s.todoTime, { color: colors.onSurfaceVariant }]}>{formatTime(item.createdAt)}</Text>
      </View>
      <TouchableOpacity onPress={onDelete} style={s.deleteBtn}>
        <Text style={s.deleteBtnIcon}>🗑️</Text>
      </TouchableOpacity>
    </View>
  )
}
