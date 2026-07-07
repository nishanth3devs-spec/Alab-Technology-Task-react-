import { StyleSheet } from 'react-native'

export function makeStyles(colors: any) {
  return StyleSheet.create({
    filters: { flexDirection: 'row', gap: 8, padding: 12, paddingHorizontal: 16 },
    filterTab: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 999, borderWidth: 1.5 },
    filterTabText: { fontSize: 13, fontWeight: '700' },
    emptyState: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, gap: 8 },
    emptyIcon: { fontSize: 48, opacity: 0.25, marginBottom: 8 },
    emptyTitle: { fontSize: 16, fontWeight: '700', opacity: 0.6 },
    emptySub: { fontSize: 13, opacity: 0.45, textAlign: 'center' },
    list: { paddingBottom: 8 },
    separator: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 20, paddingTop: 24, paddingBottom: 8 },
    separatorText: { fontSize: 12, fontWeight: '700', letterSpacing: 1.2, opacity: 0.45 },
    separatorLine: { flex: 1, height: 1 },
    todoItem: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingHorizontal: 20, paddingVertical: 14, borderBottomWidth: 1 },
    checkbox: { width: 24, height: 24, borderRadius: 6, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
    checkmark: { color: '#fff', fontSize: 13, fontWeight: '700' },
    todoBody: { flex: 1 },
    todoTitle: { fontSize: 16, lineHeight: 22 },
    todoTime: { fontSize: 11, marginTop: 2, opacity: 0.4 },
    deleteBtn: { padding: 4 },
    deleteBtnIcon: { fontSize: 16 },
    inputPanel: {
      flexDirection: 'row', gap: 12, alignItems: 'center',
      padding: 12, paddingHorizontal: 16, borderTopWidth: 1,
    },
    input: { flex: 1, borderRadius: 14, paddingHorizontal: 16, paddingVertical: 12, fontSize: 15 },
    addBtn: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
    addBtnText: { fontSize: 24, fontWeight: '300', lineHeight: 28 },
    toast: {
      position: 'absolute', bottom: 80, left: 16, right: 16,
      flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
      backgroundColor: '#333', borderRadius: 12, padding: 14, gap: 16,
    },
    toastMsg: { color: '#fff', fontSize: 14, flex: 1 },
    toastUndo: { fontSize: 13, fontWeight: '700' },
  })
}
