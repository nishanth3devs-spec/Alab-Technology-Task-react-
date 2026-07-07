import { useState, useRef } from 'react'
import {
  View, Text, TextInput, TouchableOpacity,
  ScrollView, KeyboardAvoidingView, Platform,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useTheme } from '../../../../context/ThemeContext'
import Field from '../components/Field'
import { makeStyles } from '../styles/signupStyles'
import {
  validateName, validateEmail, validatePassword, validateConfirm,
} from '../utils/signupValidation'

export default function SignUpScreen() {
  const { colors } = useTheme()
  const [view, setView] = useState('form') // 'form' | 'welcome'
  const [registeredName, setRegisteredName] = useState('')
  const [fields, setFields] = useState({ name: '', email: '', password: '', confirm: '' })
  const [touched, setTouched] = useState({ name: false, email: false, password: false, confirm: false })
  const [showPw,  setShowPw]  = useState(false)
  const [showCpw, setShowCpw] = useState(false)

  const emailRef   = useRef<TextInput>(null)
  const pwRef      = useRef<TextInput>(null)
  const confirmRef = useRef<TextInput>(null)

  const errors = {
    name:     validateName(fields.name),
    email:    validateEmail(fields.email),
    password: validatePassword(fields.password),
    confirm:  validateConfirm(fields.confirm, fields.password),
  }
  const isValid = Object.values(errors).every(e => e === null)

  function change(key: string, value: string) {
    setFields(prev => ({ ...prev, [key]: value }))
    setTouched(prev => ({ ...prev, [key]: true }))
  }

  function submit() {
    setTouched({ name: true, email: true, password: true, confirm: true })
    if (!isValid) return
    setRegisteredName(fields.name.trim())
    setView('welcome')
  }

  const s = makeStyles(colors)

  if (view === 'welcome') {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['bottom']}>
        <ScrollView contentContainerStyle={s.scroll}>
          <View style={s.card}>
            <View style={[s.badge, { backgroundColor: colors.primarySubtle }]}>
              <Text style={s.badgeIcon}>✅</Text>
            </View>
            <Text style={[s.title, { color: colors.onSurface }]}>Success!</Text>
            <Text style={[s.welcomeName, { color: colors.onSurface }]}>Welcome, {registeredName}</Text>
            <Text style={[s.welcomeSub, { color: colors.onSurfaceVariant }]}>
              Your account has been successfully created.
            </Text>
            <TouchableOpacity
              style={[s.submitBtn, { backgroundColor: colors.primary, marginTop: 32 }]}
              onPress={() => {
                setView('form')
                setFields({ name: '', email: '', password: '', confirm: '' })
                setTouched({ name: false, email: false, password: false, confirm: false })
              }}
              activeOpacity={0.85}
            >
              <Text style={[s.submitBtnText, { color: colors.onPrimary }]}>Back to Sign Up</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['bottom']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={s.scroll} keyboardShouldPersistTaps="handled">
          <View style={s.card}>
            <View style={[s.badge, { backgroundColor: colors.primarySubtle }]}>
              <Text style={s.badgeIcon}>🧑‍💼</Text>
            </View>
            <Text style={[s.title, { color: colors.onSurface }]}>Create Account</Text>
            <Text style={[s.subtitle, { color: colors.onSurfaceVariant }]}>
              Start managing your contacts today
            </Text>

            <Field
              label="Full Name" icon="👤" placeholder="Enter your full name"
              value={fields.name} onChangeText={v => change('name', v)}
              error={touched.name ? errors.name : null}
              autoComplete="name" returnKeyType="next"
              onSubmitEditing={() => emailRef.current?.focus()}
              colors={colors}
            />
            <Field
              inputRef={emailRef} label="Email Address" icon="📧"
              placeholder="Enter your email address"
              value={fields.email} onChangeText={v => change('email', v)}
              error={touched.email ? errors.email : null}
              keyboardType="email-address" autoComplete="email"
              returnKeyType="next" onSubmitEditing={() => pwRef.current?.focus()}
              colors={colors}
            />
            <Field
              inputRef={pwRef} label="Password" icon="🔒"
              placeholder="Enter the password"
              value={fields.password} onChangeText={v => change('password', v)}
              error={touched.password ? errors.password : null}
              secureTextEntry={!showPw} returnKeyType="next"
              onSubmitEditing={() => confirmRef.current?.focus()}
              suffix={
                <TouchableOpacity onPress={() => setShowPw(p => !p)}>
                  <Text style={{ fontSize: 16, opacity: 0.6 }}>{showPw ? '🙈' : '👁️'}</Text>
                </TouchableOpacity>
              }
              colors={colors}
            />
            <Field
              inputRef={confirmRef} label="Confirm Password" icon="🔐"
              placeholder="Re-enter your password"
              value={fields.confirm} onChangeText={v => change('confirm', v)}
              error={touched.confirm ? errors.confirm : null}
              secureTextEntry={!showCpw} returnKeyType="done"
              onSubmitEditing={submit}
              suffix={
                <TouchableOpacity onPress={() => setShowCpw(p => !p)}>
                  <Text style={{ fontSize: 16, opacity: 0.6 }}>{showCpw ? '🙈' : '👁️'}</Text>
                </TouchableOpacity>
              }
              colors={colors}
            />

            <TouchableOpacity
              style={[s.submitBtn, { backgroundColor: colors.primary, marginTop: 32 }]}
              onPress={submit} activeOpacity={0.85}
            >
              <Text style={[s.submitBtnText, { color: colors.onPrimary }]}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}
