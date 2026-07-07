import { StyleSheet } from 'react-native'

export function makeStyles(colors: any) {
  return StyleSheet.create({
    searchWrap: {
      flexDirection: 'row', alignItems: 'center', gap: 10,
      margin: 16, borderRadius: 999, borderWidth: 1.5, paddingHorizontal: 16, paddingVertical: 10,
    },
    searchIcon: { fontSize: 16, opacity: 0.6 },
    searchInput: { flex: 1, fontSize: 15 },
    clearBtn: { fontSize: 14, paddingHorizontal: 4 },
    center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, padding: 24 },
    errorIcon: { fontSize: 40 },
    errorText: { fontSize: 14, fontWeight: '500', textAlign: 'center', maxWidth: 260, opacity: 0.7 },
    retryBtn: { paddingHorizontal: 24, paddingVertical: 10, borderRadius: 999 },
    retryBtnText: { fontSize: 14, fontWeight: '600' },
    emptyText: { fontSize: 14, fontStyle: 'italic', opacity: 0.6 },
    countLabel: { fontSize: 11, fontWeight: '700', letterSpacing: 1.2, paddingHorizontal: 20, paddingBottom: 4, opacity: 0.5 },
    list: { paddingHorizontal: 16, paddingBottom: 16 },
    card: {
      flexDirection: 'row', alignItems: 'center', gap: 16, padding: 14,
      borderRadius: 16, borderWidth: 1,
      shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.04, shadowRadius: 8, elevation: 2,
    },
    avatar: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
    avatarIcon: { fontSize: 20 },
    cardInfo: { flex: 1 },
    cardName: { fontSize: 15, fontWeight: '700' },
    cardUsername: { fontSize: 12, marginTop: 2, opacity: 0.7 },
    arrow: { fontSize: 22, opacity: 0.4 },
    // Modal
    overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'flex-end' },
    sheet: { borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, paddingBottom: 40 },
    handle: { width: 40, height: 4, borderRadius: 2, alignSelf: 'center', marginBottom: 20 },
    modalProfile: { alignItems: 'center', marginBottom: 24, gap: 6 },
    modalAvatar: { width: 72, height: 72, borderRadius: 36, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
    modalAvatarIcon: { fontSize: 32 },
    modalName: { fontSize: 20, fontWeight: '700' },
    modalUsername: { fontSize: 13, opacity: 0.7 },
    modalRow: {
      flexDirection: 'row', alignItems: 'center', gap: 14,
      padding: 12, borderRadius: 12, marginBottom: 4,
    },
    modalRowIcon: { fontSize: 18 },
    modalRowLabel: { fontSize: 11, fontWeight: '600', letterSpacing: 0.5, opacity: 0.6 },
    modalRowValue: { fontSize: 14, fontWeight: '500', marginTop: 1 },
    closeBtn: { height: 50, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginTop: 24 },
    closeBtnText: { fontSize: 15, fontWeight: '700' },
  })
}
