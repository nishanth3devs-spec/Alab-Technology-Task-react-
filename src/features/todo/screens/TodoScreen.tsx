import { useReducer, useEffect, useRef, useState } from 'react'
import {
  View, Text, FlatList, TextInput, TouchableOpacity,
  Animated,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useTheme } from '../../../../context/ThemeContext'
import TodoItem from '../components/TodoItem'
import { loadTodos, saveTodos } from '../services/todoStorage'
import { todoReducer } from '../store/todoReducer'
import { makeStyles } from '../styles/todoStyles'
import { TodoItemType } from '../types/todoTypes'

const FILTERS = ['All', 'Active', 'Completed']

export default function TodoScreen() {
  const { colors } = useTheme()
  const [todos, dispatch] = useReducer(todoReducer, [])
  const [filter, setFilter]   = useState('All')
  const [inputVal, setInput]  = useState('')
  const [toast, setToast]     = useState<{ item: TodoItemType; index: number } | null>(null)
  
  const toastTimer = useRef<any>(null)
  const toastAnim  = useRef(new Animated.Value(0)).current
  const s = makeStyles(colors)

  // Load persisted todos on mount
  useEffect(() => {
    loadTodos().then(data => dispatch({ type: 'LOAD', todos: data }))
  }, [])

  // Persist on every change
  useEffect(() => { saveTodos(todos) }, [todos])

  // Derived
  const activeTodos    = todos.filter(t => !t.isCompleted)
  const completedTodos = todos.filter(t => t.isCompleted)
  let displayList: any[] = []
  if (filter === 'All') {
    displayList = [
      ...activeTodos,
      ...(completedTodos.length > 0 ? [{ __type: 'SEPARATOR', count: completedTodos.length }] : []),
      ...completedTodos,
    ]
  } else if (filter === 'Active') {
    displayList = activeTodos
  } else {
    displayList = completedTodos
  }

  function addTodo() {
    if (!inputVal.trim()) return
    dispatch({ type: 'ADD', title: inputVal })
    setInput('')
  }

  function deleteTodo(item: TodoItemType, index: number) {
    dispatch({ type: 'DELETE', id: item.id })
    if (toastTimer.current) clearTimeout(toastTimer.current)
    setToast({ item, index })
    Animated.timing(toastAnim, { toValue: 1, duration: 250, useNativeDriver: true }).start()
    toastTimer.current = setTimeout(() => {
      Animated.timing(toastAnim, { toValue: 0, duration: 250, useNativeDriver: true }).start(() => setToast(null))
    }, 3500)
  }

  function undoDelete() {
    if (!toast) return
    dispatch({ type: 'UNDO_DELETE', item: toast.item, index: toast.index })
    if (toastTimer.current) clearTimeout(toastTimer.current)
    Animated.timing(toastAnim, { toValue: 0, duration: 200, useNativeDriver: true }).start(() => setToast(null))
  }

  const emptyMsg = filter === 'Active' ? 'No active tasks' : filter === 'Completed' ? 'No completed tasks' : 'No tasks yet'

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['bottom']}>
      {/* Filter Tabs */}
      <View style={s.filters}>
        {FILTERS.map(f => (
          <TouchableOpacity
            key={f}
            style={[
              s.filterTab,
              { borderColor: filter === f ? colors.primary : colors.borderStrong },
              filter === f && { backgroundColor: colors.primarySubtle },
            ]}
            onPress={() => setFilter(f)} activeOpacity={0.75}
          >
            <Text style={[s.filterTabText, { color: filter === f ? colors.primary : colors.onSurfaceVariant }]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* List */}
      {displayList.length === 0 ? (
        <View style={s.emptyState}>
          <Text style={s.emptyIcon}>{filter === 'Completed' ? '✨' : '☑️'}</Text>
          <Text style={[s.emptyTitle, { color: colors.onSurfaceVariant }]}>{emptyMsg}</Text>
          <Text style={[s.emptySub, { color: colors.onSurfaceVariant }]}>
            {filter === 'Active' ? 'All tasks are completed! 🎉' : filter === 'Completed' ? 'Complete some tasks first!' : 'Add a task below to get started'}
          </Text>
        </View>
      ) : (
        <FlatList
          data={displayList}
          keyExtractor={item => item.__type === 'SEPARATOR' ? '__sep' : item.id}
          contentContainerStyle={s.list}
          renderItem={({ item }) => {
            if (item.__type === 'SEPARATOR') {
              return (
                <View style={s.separator}>
                  <Text style={[s.separatorText, { color: colors.onSurfaceVariant }]}>COMPLETED ({item.count})</Text>
                  <View style={[s.separatorLine, { backgroundColor: colors.border }]} />
                </View>
              )
            }
            return (
              <TodoItem
                item={item}
                onToggle={() => dispatch({ type: 'TOGGLE', id: item.id })}
                onDelete={() => deleteTodo(item, todos.indexOf(item))}
                colors={colors}
              />
            )
          }}
        />
      )}

      {/* Input */}
      <View style={[s.inputPanel, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
        <TextInput
          style={[s.input, { backgroundColor: colors.surfaceVariant, color: colors.onSurface }]}
          placeholder="Add a new task..."
          placeholderTextColor={colors.onSurfaceVariant}
          value={inputVal}
          onChangeText={setInput}
          onSubmitEditing={addTodo}
          returnKeyType="done"
          blurOnSubmit={false}
        />
        <TouchableOpacity
          style={[s.addBtn, { backgroundColor: colors.primary }]}
          onPress={addTodo} activeOpacity={0.8}
        >
          <Text style={[s.addBtnText, { color: colors.onPrimary }]}>+</Text>
        </TouchableOpacity>
      </View>

      {/* Toast */}
      {toast && (
        <Animated.View style={[s.toast, { opacity: toastAnim, transform: [{ translateY: toastAnim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }]}>
          <Text style={s.toastMsg} numberOfLines={1}>
            Task "{toast.item.title}" deleted
          </Text>
          <TouchableOpacity onPress={undoDelete}>
            <Text style={[s.toastUndo, { color: colors.amber }]}>Undo</Text>
          </TouchableOpacity>
        </Animated.View>
      )}
    </SafeAreaView>
  )
}
