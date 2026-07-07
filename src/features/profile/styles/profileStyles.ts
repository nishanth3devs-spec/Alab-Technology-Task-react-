import { StyleSheet } from 'react-native'

export function makeStyles(colors: any) {
  return StyleSheet.create({
    page:   { flex: 1, backgroundColor: colors.bg },
    scroll: { padding: 16, alignItems: 'center' },
    card: {
      width: '100%', maxWidth: 400,
      backgroundColor: colors.surface,
      borderRadius: 32,
      overflow: 'hidden',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: 0.15,
      shadowRadius: 24,
      elevation: 8,
    },
    header: { height: 185 },
    banner: { height: 130, borderTopLeftRadius: 32, borderTopRightRadius: 32 },
    avatarWrap: {
      position: 'absolute', bottom: 0,
      alignSelf: 'center',
      width: 110, height: 110,
      borderRadius: 55,
      borderWidth: 4,
      overflow: 'hidden',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 10,
      elevation: 5,
    },
    avatar:        { width: 110, height: 110, borderRadius: 55 },
    avatarFallback: {
      ...StyleSheet.absoluteFill,
      alignItems: 'center', justifyContent: 'center',
    },
    avatarIcon:    { fontSize: 40 },
    body: {
      paddingHorizontal: 24, paddingTop: 16, paddingBottom: 32,
      alignItems: 'center',
    },
    name:   { fontSize: 22, fontWeight: '700', letterSpacing: -0.4, textAlign: 'center' },
    handle: { fontSize: 14, fontWeight: '500', marginTop: 6, opacity: 0.7, textAlign: 'center' },
    bio:    { fontSize: 14, lineHeight: 21, marginTop: 12, textAlign: 'center', maxWidth: 280 },
    statsRow: {
      flexDirection: 'row', marginTop: 24, width: '100%',
    },
    stat:      { flex: 1, alignItems: 'center', gap: 4 },
    statValue: { fontSize: 18, fontWeight: '700' },
    statLabel: { fontSize: 12, fontWeight: '500' },
    actions: {
      flexDirection: 'row', gap: 16, marginTop: 24, width: '100%',
    },
    btn: {
      flex: 1, height: 48, borderRadius: 24,
      alignItems: 'center', justifyContent: 'center',
    },
    btnFollowing: {},
    btnOutline: { backgroundColor: 'transparent', borderWidth: 2 },
    btnText:    { fontSize: 15, fontWeight: '700' },
  })
}
