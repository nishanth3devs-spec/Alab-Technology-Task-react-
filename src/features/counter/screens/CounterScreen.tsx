import { useReducer } from 'react'
import {
  View, Text, ScrollView, TouchableOpacity,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useTheme } from '../../../../context/ThemeContext'
import { counterReducer, initialCounterState } from '../store/counterReducer'
import { makeStyles } from '../styles/counterStyles'

export default function CounterScreen() {
  const { colors } = useTheme()
  const [state, dispatch] = useReducer(counterReducer, initialCounterState)
  const { counter, undoStack, redoStack, log } = state
  const canUndo = undoStack.length > 0
  const canRedo = redoStack.length > 0
  const recentLogs = [...log].reverse().slice(0, 3)
  const s = makeStyles(colors)

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['bottom']}>
      <ScrollView contentContainerStyle={s.scroll}>
        <View style={s.card}>
          <Text style={[s.heading, { color: colors.primary }]}>COUNTER</Text>

          {/* Controls */}
          <View style={s.controls}>
            <TouchableOpacity
              style={[s.circleBtn, { borderColor: colors.primary, backgroundColor: colors.primarySubtle }]}
              onPress={() => dispatch({ type: 'DECREMENT' })}
              activeOpacity={0.7}
            >
              <Text style={[s.circleBtnText, { color: colors.primary }]}>−</Text>
            </TouchableOpacity>

            <Text style={[s.display, { color: colors.onSurface }]}>{counter}</Text>

            <TouchableOpacity
              style={[s.circleBtn, { borderColor: colors.primary, backgroundColor: colors.primarySubtle }]}
              onPress={() => dispatch({ type: 'INCREMENT' })}
              activeOpacity={0.7}
            >
              <Text style={[s.circleBtnText, { color: colors.primary }]}>+</Text>
            </TouchableOpacity>
          </View>

          {/* Undo / Redo */}
          <View style={s.undoRow}>
            <TouchableOpacity
              style={s.textBtn} disabled={!canUndo}
              onPress={() => dispatch({ type: 'UNDO' })}
            >
              <Text style={[s.textBtnLabel, { color: canUndo ? colors.primary : colors.onSurfaceVariant, opacity: canUndo ? 1 : 0.35 }]}>
                ↩ Undo
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={s.textBtn} disabled={!canRedo}
              onPress={() => dispatch({ type: 'REDO' })}
            >
              <Text style={[s.textBtnLabel, { color: canRedo ? colors.primary : colors.onSurfaceVariant, opacity: canRedo ? 1 : 0.35 }]}>
                Redo ↪
              </Text>
            </TouchableOpacity>
          </View>

          {/* Activity Log */}
          <View style={s.log}>
            <View style={[s.divider, { backgroundColor: colors.border }]} />
            <Text style={[s.logHeading, { color: colors.onSurfaceVariant }]}>RECENT ACTIVITY</Text>
            {recentLogs.length === 0
              ? <Text style={[s.logEmpty, { color: colors.onSurfaceVariant }]}>No actions recorded yet</Text>
              : recentLogs.map((entry, i) => {
                  const isReversion = entry.startsWith('Undid') || entry.startsWith('Redid')
                  return (
                    <View key={i} style={s.logEntry}>
                      <View style={[s.logDot, { backgroundColor: isReversion ? colors.primary : colors.onSurfaceVariant, opacity: isReversion ? 0.6 : 0.3 }]} />
                      <Text style={[s.logText, { color: colors.onSurface }]}>{entry}</Text>
                    </View>
                  )
                })
            }
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
