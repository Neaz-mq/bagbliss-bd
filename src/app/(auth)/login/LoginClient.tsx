'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { signIn } from 'next-auth/react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  Eye,
  EyeOff,
  ShoppingBag,
  Mail,
  Lock,
  ArrowLeft,
  Sparkles,
  Truck,
  CreditCard,
  Undo2,
} from 'lucide-react'
import toast from 'react-hot-toast'
import { useHydrated } from '@/hooks/useHydrated'

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

type LoginFormData = z.infer<typeof loginSchema>

// ── Client-only Google Button ─────────────────
function GoogleButton({
  onClick,
  isLoading,
}: {
  onClick: () => void
  isLoading: boolean
}) {
  const mounted = useHydrated()

  if (!mounted) {
    return (
      <div
        className="btn-google"
        style={{ opacity: 0, pointerEvents: 'none', visibility: 'hidden' }}
        aria-hidden="true"
      />
    )
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isLoading}
      className="btn-google"
      aria-label="Continue with Google"
      suppressHydrationWarning
    >
      {isLoading ? (
        <span className="spinner" />
      ) : (
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
          />
        </svg>
      )}
      {isLoading ? 'Connecting...' : 'Continue with Google'}
    </button>
  )
}

// ── Feature chip — used in the left brand panel ──
function FeatureChip({
  icon,
  label,
}: {
  icon: React.ReactNode
  label: string
}) {
  return (
    <div className="auth-feature">
      <span className="auth-feature-icon" aria-hidden="true">
        {icon}
      </span>
      {label}
    </div>
  )
}

// ── Login Page ────────────────────────────────
export default function LoginPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isGoogleLoading, setIsGoogleLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true)
    try {
      const result = await signIn('credentials', {
        email: data.email,
        password: data.password,
        redirect: false,
      })
      if (result?.error) {
        toast.error('Invalid email or password')
      } else {
        toast.success('Welcome back! 🎉')
        router.push('/')
        router.refresh()
      }
    } catch {
      toast.error('Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleLogin = async () => {
    setIsGoogleLoading(true)
    try {
      await signIn('google', { callbackUrl: '/' })
    } catch {
      toast.error('Google login failed. Please try again.')
      setIsGoogleLoading(false)
    }
  }

  return (
    <div className="auth-page" suppressHydrationWarning>
      {/* Left — Brand Panel */}
      <div className="auth-panel">
        <div className="auth-panel-content">
          {/* ✅ Hang-tag logo — doubles as brand mark and a link back home */}
          <Link
            href="/"
            className="auth-panel-logo-link"
            aria-label="Go to BagBliss BD home page"
          >
            <ShoppingBag size={22} strokeWidth={1.6} aria-hidden="true" />
            <h1>BagBliss BD</h1>
          </Link>

          <p>
            Trendy everyday bags for every occasion, delivered across
            Bangladesh.
          </p>

          <div className="auth-features">
            <FeatureChip
              icon={<Sparkles size={14} />}
              label="Premium quality bags"
            />
            <FeatureChip
              icon={<Truck size={14} />}
              label="Fast delivery across BD"
            />
            <FeatureChip
              icon={<CreditCard size={14} />}
              label="Secure online payment"
            />
            <FeatureChip icon={<Undo2 size={14} />} label="Easy returns" />
          </div>
        </div>

        {/* ✅ Fills the empty lower space and grounds the panel */}
        <div className="auth-panel-footer">
          Trusted by thousands of shoppers across Bangladesh
        </div>
      </div>

      {/* Right — Login Form */}
      <div className="auth-form-panel">
        <div className="auth-form-container">
          {/* ✅ Explicit "back to home" link — visible even on mobile where the left panel is hidden */}
          <Link
            href="/"
            className="auth-back-home"
            aria-label="Back to home page"
          >
            <span className="auth-back-home-icon" aria-hidden="true">
              <ArrowLeft size={13} />
            </span>
            Back to home
          </Link>

          <div className="auth-form-header">
            <h2>Welcome back</h2>
            <p>Sign in to your BagBliss account</p>
          </div>

          <GoogleButton
            onClick={handleGoogleLogin}
            isLoading={isGoogleLoading}
          />

          <div className="auth-divider">
            <span>or sign in with email</span>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="auth-form"
            noValidate
          >
            {/* Email */}
            <div className="form-group">
              <label className="form-label" htmlFor="login-email">
                Email address
              </label>
              <div className="input-wrapper" suppressHydrationWarning>
                <Mail className="input-icon" size={17} aria-hidden="true" />
                {/* ✅ suppressHydrationWarning stops password manager extensions
                    (Chrome, LastPass, 1Password) injecting data-* attributes */}
                <input
                  {...register('email')}
                  id="login-email"
                  type="email"
                  placeholder="your@email.com"
                  className={`form-input ${errors.email ? 'input-error' : ''}`}
                  autoComplete="email"
                  suppressHydrationWarning
                />
              </div>
              {errors.email && (
                <span className="error-message" role="alert">
                  {errors.email.message}
                </span>
              )}
            </div>

            {/* Password */}
            <div className="form-group">
              <div className="form-label-row">
                <label className="form-label" htmlFor="login-password">
                  Password
                </label>
                <Link href="/forgot-password" className="forgot-link">
                  Forgot password?
                </Link>
              </div>
              <div
                className="input-wrapper"
                style={{ position: 'relative' }}
                suppressHydrationWarning
              >
                <Lock className="input-icon" size={17} aria-hidden="true" />
                <input
                  {...register('password')}
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  className={`form-input ${errors.password ? 'input-error' : ''}`}
                  autoComplete="current-password"
                  suppressHydrationWarning
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="password-toggle"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  suppressHydrationWarning
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              {errors.password && (
                <span className="error-message" role="alert">
                  {errors.password.message}
                </span>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full"
              style={{ justifyContent: 'center' }}
              suppressHydrationWarning
            >
              {isLoading ? (
                <>
                  <span className="spinner" />
                  Signing in...
                </>
              ) : (
                'Sign in'
              )}
            </button>
          </form>

          <div className="auth-switch">
            Don&apos;t have an account?{' '}
            <Link href="/register" className="auth-switch-link">
              Create one free
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
