import { Tabs } from 'expo-router'
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native'
import { useTheme } from '../../context/ThemeContext'

const TABS = [
  { name: 'index',   label: 'Profile', icon: '🪪' },
  { name: 'counter', label: 'Counter', icon: '🔢' },
  { name: 'users',   label: 'Users',   icon: '👥' },
  { name: 'signup',  label: 'Sign Up', icon: '📝' },
  { name: 'todo',    label: 'To-Do',   icon: '✅' },
]

function TabBar({ state, descriptors, navigation }) {
  const { colors } = useTheme()

  return (
    <View style={[styles.tabBar, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
      {state.routes.map((route, index) => {
        const tab = TABS.find(t => t.name === route.name) || TABS[index]
        const isFocused = state.index === index

        return (
          <TouchableOpacity
            key={route.key}
            style={[
              styles.tab,
              isFocused && { backgroundColor: colors.primarySubtle },
            ]}
            onPress={() => {
              const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true })
              if (!isFocused && !event.defaultPrevented) navigation.navigate(route.name)
            }}
            activeOpacity={0.7}
          >
            <Text style={styles.tabIcon}>{tab?.icon}</Text>
            <Text style={[styles.tabLabel, { color: isFocused ? colors.primary : colors.onSurfaceVariant }]}>
              {tab?.label}
            </Text>
          </TouchableOpacity>
        )
      })}
    </View>
  )
}

export default function TabLayout() {
  const { colors, isDark, toggleTheme } = useTheme()

  return (
    <Tabs
      tabBar={props => <TabBar {...props} />}
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTitleStyle: { color: colors.onSurface, fontWeight: '700', fontSize: 17 },
        headerShadowVisible: true,
        headerRight: () => (
          <TouchableOpacity onPress={toggleTheme} style={styles.themeBtn}>
            <Text style={styles.themeBtnText}>{isDark ? '☀️' : '🌙'}</Text>
          </TouchableOpacity>
        ),
      }}
    >
      <Tabs.Screen name="index"   options={{ title: 'Task 1: Profile Card'  }} />
      <Tabs.Screen name="counter" options={{ title: 'Task 2: Counter Screen' }} />
      <Tabs.Screen name="users"   options={{ title: 'Task 3: User List'      }} />
      <Tabs.Screen name="signup"  options={{ title: 'Task 4: Sign-up Form'   }} />
      <Tabs.Screen name="todo"    options={{ title: 'Task 5: To-Do List'     }} />
    </Tabs>
  )
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    paddingBottom: 8,
    paddingTop: 6,
    paddingHorizontal: 4,
    gap: 4,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 12,
    gap: 3,
  },
  tabIcon: { fontSize: 20 },
  tabLabel: { fontSize: 10, fontWeight: '600' },
  themeBtn: {
    width: 36, height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  themeBtnText: { fontSize: 20 },
})
