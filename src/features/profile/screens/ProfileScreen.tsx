import { ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useTheme } from '../../../../context/ThemeContext'
import ProfileCard from '../components/ProfileCard'
import { makeStyles } from '../styles/profileStyles'

export default function ProfileScreen() {
  const { colors } = useTheme()
  const s = makeStyles(colors)

  return (
    <SafeAreaView style={[s.page, { backgroundColor: colors.bg }]} edges={['bottom']}>
      <ScrollView contentContainerStyle={s.scroll}>
        <ProfileCard />
      </ScrollView>
    </SafeAreaView>
  )
}
