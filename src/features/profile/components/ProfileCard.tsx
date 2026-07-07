import { useState } from 'react'
import {
  View, Text, Image, TouchableOpacity, ActivityIndicator,
} from 'react-native'
import { useTheme } from '../../../../context/ThemeContext'
import { makeStyles } from '../styles/profileStyles'
import { ProfileStat } from '../types/profileTypes'

const AVATAR_URL =
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=687&auto=format&fit=crop'

const STATS: ProfileStat[] = [
  { label: 'Posts',     value: '142' },
  { label: 'Followers', value: '2k'  },
  { label: 'Following', value: '32'  },
]

export default function ProfileCard() {
  const { colors } = useTheme()
  const [imgLoaded, setImgLoaded] = useState(false)
  const [imgError, setImgError]   = useState(false)
  const [following, setFollowing] = useState(false)

  const s = makeStyles(colors)

  return (
    <View style={s.card}>
      {/* ── Header Banner + Avatar ── */}
      <View style={s.header}>
        <View style={[s.banner, { backgroundColor: colors.primary }]} />
        <View style={[s.avatarWrap, { borderColor: colors.surface }]}>
          {!imgLoaded && !imgError && (
            <View style={[s.avatarFallback, { backgroundColor: colors.surfaceVariant }]}>
              <ActivityIndicator color={colors.primary} />
            </View>
          )}
          {imgError && (
            <View style={[s.avatarFallback, { backgroundColor: colors.surfaceVariant }]}>
              <Text style={s.avatarIcon}>👤</Text>
            </View>
          )}
          <Image
            source={{ uri: AVATAR_URL }}
            style={[s.avatar, { opacity: imgLoaded ? 1 : 0 }]}
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgError(true)}
          />
        </View>
      </View>

      {/* ── Body ── */}
      <View style={s.body}>
        <Text style={[s.name, { color: colors.onSurface }]}>Test user</Text>
        <Text style={[s.handle, { color: colors.onSurfaceVariant }]}>@Test-user001</Text>
        <Text style={[s.bio, { color: colors.onSurfaceVariant }]}>I am a flutter developer</Text>

        {/* Stats */}
        <View style={s.statsRow}>
          {STATS.map(stat => (
            <View key={stat.label} style={s.stat}>
              <Text style={[s.statValue, { color: colors.onSurface }]}>{stat.value}</Text>
              <Text style={[s.statLabel, { color: colors.onSurfaceVariant }]}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Actions */}
        <View style={s.actions}>
          <TouchableOpacity
            style={[
              s.btn,
              following
                ? [s.btnFollowing, { backgroundColor: colors.primarySubtle }]
                : { backgroundColor: colors.primary },
            ]}
            onPress={() => setFollowing(f => !f)}
            activeOpacity={0.8}
          >
            <Text style={[s.btnText, { color: following ? colors.primary : colors.onPrimary }]}>
              {following ? 'Following ✓' : 'Follow'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[s.btn, s.btnOutline, { borderColor: colors.primary }]}
            activeOpacity={0.8}
          >
            <Text style={[s.btnText, { color: colors.primary }]}>Message</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}
