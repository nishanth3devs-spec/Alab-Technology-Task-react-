import { View, Text, TouchableOpacity, Modal, Pressable } from 'react-native'
import { useTheme } from '../../../../context/ThemeContext'
import { makeStyles } from '../styles/usersStyles'
import { User } from '../types/usersTypes'

interface UserDetailModalProps {
  user: User | null
  visible: boolean
  onClose: () => void
}

export default function UserDetailModal({ user, visible, onClose }: UserDetailModalProps) {
  const { colors } = useTheme()
  const s = makeStyles(colors)

  if (!user) return null

  const details = [
    { icon: '📧', label: 'Email',   value: user.email },
    { icon: '📞', label: 'Phone',   value: user.phone },
    { icon: '🌐', label: 'Website', value: user.website },
    { icon: '🏢', label: 'Company', value: user.company?.name ?? 'N/A' },
  ]

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <Pressable style={s.overlay} onPress={onClose}>
        <Pressable style={[s.sheet, { backgroundColor: colors.surface }]} onPress={() => {}}>
          <View style={[s.handle, { backgroundColor: colors.borderStrong }]} />
          
          <View style={s.modalProfile}>
            <View style={[s.modalAvatar, { backgroundColor: colors.primarySubtle }]}>
              <Text style={s.modalAvatarIcon}>👤</Text>
            </View>
            <Text style={[s.modalName, { color: colors.onSurface }]}>{user.name}</Text>
            <Text style={[s.modalUsername, { color: colors.onSurfaceVariant }]}>@{user.username}</Text>
          </View>

          {details.map(row => (
            <View key={row.label} style={[s.modalRow, { backgroundColor: colors.surfaceVariant }]}>
              <Text style={s.modalRowIcon}>{row.icon}</Text>
              <View style={{ flex: 1 }}>
                <Text style={[s.modalRowLabel, { color: colors.onSurfaceVariant }]}>{row.label.toUpperCase()}</Text>
                <Text style={[s.modalRowValue, { color: colors.onSurface }]}>{row.value}</Text>
              </View>
            </View>
          ))}

          <TouchableOpacity
            style={[s.closeBtn, { backgroundColor: colors.primary }]}
            onPress={onClose}
            activeOpacity={0.85}
          >
            <Text style={[s.closeBtnText, { color: colors.onPrimary }]}>Close</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  )
}
