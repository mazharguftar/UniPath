'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Mail, Lock, User, Loader2, CheckCircle2, AlertCircle } from 'lucide-react'
import { signupUser, saveToken } from '@/lib/auth'

type FieldError = string | null

const validateName = (v: string): FieldError => {
  if (!v.trim()) return 'Full name is required'
  if (v.trim().length < 2) return 'Name must be at least 2 characters'
  return null
}
const validateEmail = (v: string): FieldError => {
  if (!v) return 'Email is required'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Enter a valid email address'
  return null
}
const validatePassword = (v: string): FieldError => {
  if (!v) return 'Password is required'
  if (v.length < 8) return 'Password must be at least 8 characters'
  return null
}
const validateConfirm = (v: string, pw: string): FieldError => {
  if (!v) return 'Please confirm your password'
  if (v !== pw) return 'Passwords do not match'
  return null
}

function getStrength(pw: string) {
  if (!pw) return { score: 0, label: '', color: '' }
  let s = 0
  if (pw.length >= 8) s++
  if (/[A-Z]/.test(pw)) s++
  if (/[0-9]/.test(pw)) s++
  if (/[^A-Za-z0-9]/.test(pw)) s++
  return {
    score: s,
    label: ['Weak', 'Fair', 'Good', 'Strong'][s - 1] ?? 'Weak',
    color: ['#EF4444', '#F59E0B', '#3B82F6', '#22C55E'][s - 1] ?? '#EF4444',
  }
}

interface InputFieldProps {
  id: string; label: string; type: string; value: string; error: FieldError
  icon: React.ReactNode; rightElement?: React.ReactNode; placeholder: string
  onChange: (v: string) => void; onBlur: () => void
}

function InputField({ id, label, type, value, error, icon, rightElement, placeholder, onChange, onBlur }: InputFieldProps) {
  const isValid = value && !error
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-foreground">{label}</label>
      <div className="relative">
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">{icon}</span>
        <input
          id={id} type={type} value={value} placeholder={placeholder} autoComplete={id}
          onChange={(e) => onChange(e.target.value)} onBlur={onBlur}
          className={`w-full pl-10 pr-10 py-3 rounded-xl border bg-card text-foreground text-sm placeholder:text-muted-foreground outline-none transition-all duration-200 focus:ring-2 focus:ring-ring focus:border-ring ${error ? 'border-destructive focus:ring-destructive/40' : isValid ? 'border-green-500 focus:ring-green-500/30' : 'border-border'}`}
        />
        {rightElement && <span className="absolute right-3.5 top-1/2 -translate-y-1/2">{rightElement}</span>}
        {!rightElement && isValid && <CheckCircle2 className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-green-500 pointer-events-none" />}
      </div>
      <AnimatePresence>
        {error && (
          <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }} className="flex items-center gap-1.5 text-xs text-destructive">
            <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />{error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function SignupForm() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [nameError, setNameError] = useState<FieldError>(null)
  const [emailError, setEmailError] = useState<FieldError>(null)
  const [passwordError, setPasswordError] = useState<FieldError>(null)
  const [confirmError, setConfirmError] = useState<FieldError>(null)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [apiError, setApiError] = useState<string | null>(null)

  const strength = getStrength(password)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const nErr = validateName(name)
    const eErr = validateEmail(email)
    const pErr = validatePassword(password)
    const cErr = validateConfirm(confirm, password)
    setNameError(nErr); setEmailError(eErr); setPasswordError(pErr); setConfirmError(cErr)
    if (nErr || eErr || pErr || cErr) return

    setLoading(true)
    setApiError(null)
    try {
      const res = await signupUser({ full_name: name, email, password })
      saveToken(res.access_token, false)
      setSuccess(true)
      setTimeout(() => router.push('/dashboard'), 1000)
    } catch (err: unknown) {
      setApiError(err instanceof Error ? err.message : 'Signup failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-2">Create your account</h2>
        <p className="text-muted-foreground text-sm leading-relaxed">Join UniPath and start your journey to the perfect university.</p>
      </div>

      <AnimatePresence>
        {success && (
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="mb-6 p-4 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0" />
            <p className="text-green-800 dark:text-green-300 text-sm font-medium">Account created! Redirecting to dashboard…</p>
          </motion.div>
        )}
        {apiError && (
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0" />
            <p className="text-red-800 dark:text-red-300 text-sm">{apiError}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <InputField id="name" label="Full name" type="text" value={name} error={nameError} icon={<User className="w-4 h-4" />} placeholder="Muhammad Ali Khan"
          onChange={(v) => { setName(v); if (nameError) setNameError(validateName(v)) }}
          onBlur={() => setNameError(validateName(name))} />

        <InputField id="email" label="Email address" type="email" value={email} error={emailError} icon={<Mail className="w-4 h-4" />} placeholder="you@example.com"
          onChange={(v) => { setEmail(v); if (emailError) setEmailError(validateEmail(v)) }}
          onBlur={() => setEmailError(validateEmail(email))} />

        <div className="flex flex-col gap-1.5">
          <InputField id="new-password" label="Password" type={showPassword ? 'text' : 'password'} value={password} error={passwordError} icon={<Lock className="w-4 h-4" />} placeholder="Min. 8 characters"
            onChange={(v) => { setPassword(v); if (passwordError) setPasswordError(validatePassword(v)) }}
            onBlur={() => setPasswordError(validatePassword(password))}
            rightElement={
              <button type="button" onClick={() => setShowPassword((p) => !p)} className="text-muted-foreground hover:text-foreground transition-colors">
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            } />
          {password && (
            <div className="flex items-center gap-2 mt-1">
              <div className="flex gap-1 flex-1">
                {[1,2,3,4].map((i) => (
                  <div key={i} className="h-1 flex-1 rounded-full transition-colors duration-300" style={{ background: i <= strength.score ? strength.color : 'var(--border)' }} />
                ))}
              </div>
              <span className="text-xs font-medium" style={{ color: strength.color }}>{strength.label}</span>
            </div>
          )}
        </div>

        <InputField id="confirm-password" label="Confirm password" type={showConfirm ? 'text' : 'password'} value={confirm} error={confirmError} icon={<Lock className="w-4 h-4" />} placeholder="Repeat your password"
          onChange={(v) => { setConfirm(v); if (confirmError) setConfirmError(validateConfirm(v, password)) }}
          onBlur={() => setConfirmError(validateConfirm(confirm, password))}
          rightElement={
            <button type="button" onClick={() => setShowConfirm((p) => !p)} className="text-muted-foreground hover:text-foreground transition-colors">
              {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          } />

        <motion.button type="submit" disabled={loading || success} whileTap={{ scale: 0.985 }}
          className="w-full py-3 rounded-xl bg-[#F59E0B] text-[#0B1F3A] font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#D97706] transition-colors duration-200 disabled:opacity-70 disabled:cursor-not-allowed shadow-md shadow-[#F59E0B]/20">
          {loading ? <><Loader2 className="w-4 h-4 animate-spin" />Creating account…</> : 'Create Account'}
        </motion.button>
      </form>

      <p className="text-center text-sm text-muted-foreground mt-6">
        Already have an account?{' '}
        <Link href="/login" className="text-primary font-semibold hover:text-primary/80 transition-colors">Sign in</Link>
      </p>
    </div>
  )
}
