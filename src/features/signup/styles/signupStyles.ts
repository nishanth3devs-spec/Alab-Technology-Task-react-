import { StyleSheet } from 'react-native'

export function makeStyles(colors: any) {
  return StyleSheet.create({
    scroll: { padding: 20, alignItems: 'center' },
    card: {
      width: '100%', maxWidth: 390,
      backgroundColor: colors.surface,
      borderRadius: 24, padding: 24,
      borderWidth: 1, borderColor: colors.border,
      shadowColor: '#000', shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.05, shadowRadius: 20, elevation: 4,
      alignItems: 'center',
    },
    badge: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
    badgeIcon: { fontSize: 28 },
    title: { fontSize: 22, fontWeight: '700', letterSpacing: -0.5, marginBottom: 6 },
    subtitle: { fontSize: 13, opacity: 0.6, marginBottom: 32, textAlign: 'center' },
    welcomeName: { fontSize: 18, fontWeight: '700', marginTop: 16, marginBottom: 10 },
    welcomeSub: { fontSize: 13, opacity: 0.6, textAlign: 'center', lineHeight: 20, maxWidth: 260 },
    fieldGroup: { width: '100%', marginBottom: 18 },
    fieldLabel: { fontSize: 13, fontWeight: '600', marginBottom: 6 },
    fieldWrap: {
      flexDirection: 'row', alignItems: 'center', gap: 10,
      borderRadius: 12, borderWidth: 1.5, paddingHorizontal: 14, paddingVertical: 12,
    },
    fieldIcon: { fontSize: 16, opacity: 0.7 },
    fieldInput: { flex: 1, fontSize: 14 },
    fieldError: { fontSize: 12, fontWeight: '500', marginTop: 4, paddingLeft: 2 },
    submitBtn: { width: '100%', height: 52, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
    submitBtnText: { fontSize: 15, fontWeight: '700' },
  })
}
