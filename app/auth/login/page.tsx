'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { LogIn, UserPlus } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)
  const [success, setSuccess] = useState('')
  const router = useRouter()

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    if (isSignUp) {
      const { data: authData, error: signUpError } = await supabase.auth.signUp({
        email, password, options: { data: { full_name: fullName } }
      })
      if (signUpError) { setError(signUpError.message); setLoading(false); return }
      if (authData.user) {
        const { error: insertError } = await supabase.from('users').insert({
          id: authData.user.id, email, full_name: fullName, role: 'agent',
        })
        if (insertError) { setError(`Account created but profile error: ${insertError.message}`); setLoading(false); return }
        setSuccess('Account created. Promote yourself to admin in Supabase, then sign in.')
        setIsSignUp(false)
        setLoading(false)
      }
    } else {
      const { error: signInError } = await supabase.auth.signInWithPassword({ email, password })
      if (signInError) { setError(signInError.message); setLoading(false) }
      else router.push('/dashboard')
    }
  }

  return (
    <div className="pt-16 min-h-screen bg-neutral-50 flex items-center justify-center">
      <div className="max-w-md w-full mx-5">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-10 h-10 bg-brand-red flex items-center justify-center">
              <span className="text-white font-display font-900 text-sm">KK</span>
            </div>
            <span className="font-display font-800 text-2xl text-neutral-900 uppercase">KK Motors</span>
          </div>
          <div className="w-10 h-0.5 bg-brand-red mx-auto mb-4" />
          <h1 className="font-display font-900 text-3xl text-neutral-900 uppercase">
            Staff {isSignUp ? 'Sign Up' : 'Login'}
          </h1>
          <p className="text-neutral-500 text-sm font-light mt-2">
            {isSignUp ? 'Create your staff account' : 'Sign in to access the dashboard'}
          </p>
        </div>

        <div className="bg-white border border-neutral-200 p-8 shadow-card">
          {/* Red top stripe */}
          <div className="h-1 bg-brand-red -mx-8 -mt-8 mb-8" />

          {error && (
            <div className="mb-6 p-4 bg-brand-red/10 border border-brand-red/20 text-brand-red text-sm">
              {error}
            </div>
          )}
          {success && (
            <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm">
              {success}
              <div className="mt-2 text-xs text-neutral-500">
                Run this in Supabase SQL Editor:
                <code className="bg-neutral-100 p-1.5 block mt-1 text-neutral-700 font-mono text-xs">
                  UPDATE users SET role = 'admin' WHERE email = '{email}';
                </code>
              </div>
            </div>
          )}

          <form onSubmit={handleAuth} className="space-y-5">
            {isSignUp && (
              <div>
                <label className="block text-xs font-display font-700 text-neutral-500 uppercase tracking-widest mb-1.5">Full Name</label>
                <input type="text" value={fullName} onChange={e => setFullName(e.target.value)} required className="input-field" placeholder="Jane Doe" />
              </div>
            )}
            <div>
              <label className="block text-xs font-display font-700 text-neutral-500 uppercase tracking-widest mb-1.5">Email Address</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="input-field" placeholder="you@kk-motors.co.za" />
            </div>
            <div>
              <label className="block text-xs font-display font-700 text-neutral-500 uppercase tracking-widest mb-1.5">Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} required minLength={6} className="input-field" placeholder="••••••••" />
              {isSignUp && <p className="text-xs text-neutral-400 mt-1 font-light">Minimum 6 characters</p>}
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-3.5 disabled:opacity-50 gap-2">
              {isSignUp ? <UserPlus className="w-4 h-4" /> : <LogIn className="w-4 h-4" />}
              {loading ? (isSignUp ? 'Creating...' : 'Signing in...') : (isSignUp ? 'Create Account' : 'Sign In')}
            </button>
          </form>

          <div className="mt-6 flex flex-col items-center gap-3">
            <button
              onClick={() => { setIsSignUp(o => !o); setError(''); setSuccess('') }}
              className="text-sm text-neutral-400 hover:text-brand-red transition-colors font-light"
            >
              {isSignUp ? 'Already have an account? Sign In' : 'Need an account? Sign Up'}
            </button>
            <Link href="/" className="text-sm text-neutral-400 hover:text-brand-red transition-colors font-light">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
