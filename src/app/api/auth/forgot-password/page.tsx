'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Mail, ArrowLeft, ShoppingBag, CheckCircle2 } from 'lucide-react'
import toast from 'react-hot-toast'

const schema = z.object({
  email: z.string().trim().email('Please enter a valid email'),
})
type FormData = z.infer<typeof schema>

export default function ForgotPasswordPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [sentTo, setSentTo] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    setIsLoading(true)
    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: data.email }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) {
        toast.error(json.error ?? 'Something went wrong. Please try again.')
        return
      }
      setSentTo(data.email)
    } catch {
      toast.error('Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="auth-page" suppressHydrationWarning>
      <div className="auth-panel">
        <div className="auth-panel-content">
          <Link
            href="/"
            className="auth-panel-logo-link"
            aria-label="Go to BagBliss BD home page"
          >
            <ShoppingBag size={22} strokeWidth={1.6} aria-hidden="true" />
            <h1>BagBliss BD</h1>
          </Link>
          <p>
            Forgot your password? It happens. We will email you a secure link to
            set a new one.
          </p>
        </div>
      </div>

      <div className="auth-form-panel">
        <div className="auth-form-container">
          <Link href="/login" className="auth-back-home">
            <span className="auth-back-home-icon" aria-hidden="true">
              <ArrowLeft size={13} />
            </span>
            Back to sign in
          </Link>

          {sentTo ? (
            <div className="auth-form-header" role="status">
              <CheckCircle2 size={40} color="#E91E8C" aria-hidden="true" />
              <h2>Check your email</h2>
              <p>
                If an account exists for <strong>{sentTo}</strong>, we have sent
                a password reset link. It is valid for 30 minutes. Check your
                spam folder if you do not see it.
              </p>
              <button
                type="button"
                className="auth-switch-link"
                style={{
                  background: 'none',
                  border: 0,
                  padding: 0,
                  marginTop: '1rem',
                  cursor: 'pointer',
                }}
                onClick={() => setSentTo(null)}
              >
                Use a different email
              </button>
            </div>
          ) : (
            <>
              <div className="auth-form-header">
                <h2>Reset your password</h2>
                <p>Enter the email you used to create your account.</p>
              </div>

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="auth-form"
                noValidate
              >
                <div className="form-group">
                  <label className="form-label" htmlFor="forgot-email">
                    Email address
                  </label>
                  <div className="input-wrapper" suppressHydrationWarning>
                    <Mail className="input-icon" size={17} aria-hidden="true" />
                    <input
                      {...register('email')}
                      id="forgot-email"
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
                      Sending...
                    </>
                  ) : (
                    'Send reset link'
                  )}
                </button>
              </form>
            </>
          )}

          <div className="auth-switch">
            Remembered it?{' '}
            <Link href="/login" className="auth-switch-link">
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
