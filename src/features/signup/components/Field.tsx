import { View, Text, TextInput } from 'react-native'
import { makeStyles } from '../styles/signupStyles'

interface FieldProps {
  label: string
  icon: string
  placeholder: string
  value: string
  onChangeText: (v: string) => void
  error: string | null
  suffix?: React.ReactNode
  colors: any
  inputRef?: React.RefObject<any>
  [key: string]: any
}

export default function Field({
  label, icon, placeholder, value, onChangeText, error, suffix, colors, inputRef, ...rest
}: FieldProps) {
  const s = makeStyles(colors)
  const hasError = !!error

  return (
    <View style={s.fieldGroup}>
      <Text style={[s.fieldLabel, { color: colors.onSurfaceVariant }]}>{label}</Text>
      <View style={[s.fieldWrap, { borderColor: hasError ? colors.error : 'transparent', backgroundColor: 'rgba(0,0,0,0.03)' }]}>
        <Text style={s.fieldIcon}>{icon}</Text>
        <TextInput
          ref={inputRef}
          style={[s.fieldInput, { color: colors.onSurface }]}
          placeholder={placeholder}
          placeholderTextColor={colors.onSurfaceVariant}
          value={value}
          onChangeText={onChangeText}
          autoCapitalize="none"
          {...rest}
        />
        {suffix}
      </View>
      {error && <Text style={[s.fieldError, { color: colors.error }]}>{error}</Text>}
    </View>
  )
}
