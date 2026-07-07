import { useState, useEffect } from 'react'
import {
  View, Text, FlatList, TextInput, TouchableOpacity,
  ActivityIndicator,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useTheme } from '../../../../context/ThemeContext'
import { fetchUsers } from '../api/usersApi'
import UserCard from '../components/UserCard'
import UserDetailModal from '../components/UserDetailModal'
import { makeStyles } from '../styles/usersStyles'
import { User } from '../types/usersTypes'

export default function UsersScreen() {
  const { colors } = useTheme()
  const [users, setUsers]               = useState<User[]>([])
  const [filtered, setFiltered]         = useState<User[]>([])
  const [isLoading, setIsLoading]       = useState(true)
  const [error, setError]               = useState<string | null>(null)
  const [query, setQuery]               = useState('')
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  
  const s = makeStyles(colors)

  async function loadUsers() {
    setIsLoading(true)
    setError(null)
    try {
      const ctrl = new AbortController()
      const tid  = setTimeout(() => ctrl.abort(), 10000)
      const data = await fetchUsers(ctrl.signal)
      clearTimeout(tid)
      setUsers(data)
      setFiltered(data)
    } catch (e: any) {
      setError(e.name === 'AbortError' ? 'Connection timed out. Please try again.' : (e.message || 'Failed to load users.'))
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => { loadUsers() }, [])

  useEffect(() => {
    const q = query.toLowerCase().trim()
    setFiltered(users.filter(u => u.name.toLowerCase().includes(q) || u.username.toLowerCase().includes(q)))
  }, [query, users])

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['bottom']}>
      {/* Search */}
      <View style={[s.searchWrap, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={s.searchIcon}>🔍</Text>
        <TextInput
          style={[s.searchInput, { color: colors.onSurface }]}
          placeholder="Search by name or username..."
          placeholderTextColor={colors.onSurfaceVariant}
          value={query}
          onChangeText={setQuery}
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')}>
            <Text style={[s.clearBtn, { color: colors.onSurfaceVariant }]}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Body */}
      {isLoading ? (
        <View style={s.center}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : error ? (
        <View style={s.center}>
          <Text style={s.errorIcon}>⚠️</Text>
          <Text style={[s.errorText, { color: colors.onSurfaceVariant }]}>{error}</Text>
          <TouchableOpacity style={[s.retryBtn, { backgroundColor: colors.primary }]} onPress={loadUsers}>
            <Text style={[s.retryBtnText, { color: colors.onPrimary }]}>↺ Retry</Text>
          </TouchableOpacity>
        </View>
      ) : filtered.length === 0 ? (
        <View style={s.center}>
          <Text style={[s.emptyText, { color: colors.onSurfaceVariant }]}>No matching users found</Text>
        </View>
      ) : (
        <>
          <Text style={[s.countLabel, { color: colors.onSurfaceVariant }]}>
            CONTACTS ({filtered.length})
          </Text>
          <FlatList
            data={filtered}
            keyExtractor={item => String(item.id)}
            contentContainerStyle={s.list}
            ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
            renderItem={({ item }) => (
              <UserCard
                user={item}
                onPress={() => setSelectedUser(item)}
              />
            )}
          />
        </>
      )}

      {/* Detail Modal */}
      <UserDetailModal
        user={selectedUser}
        visible={!!selectedUser}
        onClose={() => setSelectedUser(null)}
      />
    </SafeAreaView>
  )
}
