'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Lock, Eye, EyeOff, ArrowLeft, ShoppingBag } from 'lucide-react'
import toast from 'react-hot-toast'

const schema = z
  .object({
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .max(128, 'Password is too long')
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        'Password must contain uppercase, lowercase and number'
      ),
    confirm: z.string(),
  })
  .refine((d) => d.password === d.confirm, {
    message: 'Passwords do not match',
    path: ['confirm'],
  })
type FormData = z.infer<typeof schema>

export default function ResetPasswordClient() {
  const router = useRouter()
  const params = useSearchParams()
  const token = params.get('token') ?? ''
  const email = params.get('email') ?? ''
  const linkLooksValid = /^[a-f0-9]{64}$/.test(token) && email.includes('@')

  const [show, setShow] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    setIsLoading(true)
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, token, password: data.password }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) {
        toast.error(json.error ?? 'Something went wrong. Please try again.')
        return
      }
      toast.success('Password updated. Please sign in.')
      router.push('/login')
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
          <p>Choose a new password for your BagBliss account.</p>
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

          {!linkLooksValid ? (
            <div className="auth-form-header">
              <h2>Link not valid</h2>
              <p>
                This reset link is incomplete or has expired. Please request a
                new one.
              </p>
              <Link
                href="/forgot-password"
                className="btn-primary w-full"
                style={{ justifyContent: 'center', marginTop: '1.25rem' }}
              >
                Request a new link
              </Link>
            </div>
          ) : (
            <>
              <div className="auth-form-header">
                <h2>Set a new password</h2>
                <p>For {email}</p>
              </div>

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="auth-form"
                noValidate
              >
                <div className="form-group">
                  <label className="form-label" htmlFor="reset-password">
                    New password
                  </label>
                  <div
                    className="input-wrapper"
                    style={{ position: 'relative' }}
                    suppressHydrationWarning
                  >
                    <Lock className="input-icon" size={17} aria-hidden="true" />
                    <input
                      {...register('password')}
                      id="reset-password"
                      type={show ? 'text' : 'password'}
                      placeholder="8+ chars, upper, lower and number"
                      className={`form-input ${errors.password ? 'input-error' : ''}`}
                      autoComplete="new-password"
                      suppressHydrationWarning
                    />
                    <button
                      type="button"
                      onClick={() => setShow((v) => !v)}
                      className="password-toggle"
                      aria-label={show ? 'Hide password' : 'Show password'}
                      suppressHydrationWarning
                    >
                      {show ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                  {errors.password && (
                    <span className="error-message" role="alert">
                      {errors.password.message}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="reset-confirm">
                    Confirm new password
                  </label>
                  <div className="input-wrapper" suppressHydrationWarning>
                    <Lock className="input-icon" size={17} aria-hidden="true" />
                    <input
                      {...register('confirm')}
                      id="reset-confirm"
                      type={show ? 'text' : 'password'}
                      placeholder="Type it again"
                      className={`form-input ${errors.confirm ? 'input-error' : ''}`}
                      autoComplete="new-password"
                      suppressHydrationWarning
                    />
                  </div>
                  {errors.confirm && (
                    <span className="error-message" role="alert">
                      {errors.confirm.message}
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
                      Saving...
                    </>
                  ) : (
                    'Update password'
                  )}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
