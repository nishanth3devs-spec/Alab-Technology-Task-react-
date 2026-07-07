import { StyleSheet } from 'react-native'

export function makeStyles(colors: any) {
  return StyleSheet.create({
    scroll: { padding: 24, alignItems: 'center' },
    card: {
      width: '100%', maxWidth: 380,
      backgroundColor: colors.surface,
      borderRadius: 28, padding: 32,
      borderWidth: 1, borderColor: colors.border,
      shadowColor: '#000', shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.08, shadowRadius: 16, elevation: 4,
    },
    heading: { textAlign: 'center', fontSize: 12, fontWeight: '700', letterSpacing: 1.5, marginBottom: 32, opacity: 0.85 },
    controls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 24, marginBottom: 24 },
    circleBtn: {
      width: 52, height: 52, borderRadius: 26,
      borderWidth: 1.5, alignItems: 'center', justifyContent: 'center',
    },
    circleBtnText: { fontSize: 24, fontWeight: '300', lineHeight: 28 },
    display: { fontSize: 76, fontWeight: '300', letterSpacing: -4, width: 110, textAlign: 'center' },
    undoRow: { flexDirection: 'row', justifyContent: 'center', gap: 16, marginBottom: 24 },
    textBtn: { paddingHorizontal: 14, paddingVertical: 6 },
    textBtnLabel: { fontSize: 13, fontWeight: '600' },
    log: { minHeight: 145 },
    divider: { height: 1, marginBottom: 16 },
    logHeading: { fontSize: 11, fontWeight: '700', letterSpacing: 1, marginBottom: 12, opacity: 0.6 },
    logEmpty: { fontSize: 13, fontStyle: 'italic', opacity: 0.4 },
    logEntry: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 4 },
    logDot: { width: 6, height: 6, borderRadius: 3 },
    logText: { fontSize: 13, flex: 1, opacity: 0.7 },
  })
}
