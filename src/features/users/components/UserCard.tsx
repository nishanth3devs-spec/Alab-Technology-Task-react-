import { View, Text, TouchableOpacity } from 'react-native'
import { useTheme } from '../../../../context/ThemeContext'
import { makeStyles } from '../styles/usersStyles'
import { User } from '../types/usersTypes'

interface UserCardProps {
  user: User
  onPress: () => void
}

export default function UserCard({ user, onPress }: UserCardProps) {
  const { colors } = useTheme()
  const s = makeStyles(colors)

  return (
    <TouchableOpacity
      style={[s.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
      onPress={onPress}
      activeOpacity={0.75}
    >
      <View style={[s.avatar, { backgroundColor: colors.primarySubtle }]}>
        <Text style={s.avatarIcon}>👤</Text>
      </View>
      <View style={s.cardInfo}>
        <Text style={[s.cardName, { color: colors.onSurface }]}>{user.name}</Text>
        <Text style={[s.cardUsername, { color: colors.onSurfaceVariant }]}>@{user.username}</Text>
      </View>
      <Text style={[s.arrow, { color: colors.onSurfaceVariant }]}>›</Text>
    </TouchableOpacity>
  )
}
