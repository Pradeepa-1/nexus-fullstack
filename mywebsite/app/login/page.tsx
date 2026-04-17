"use client"
import { useState } from 'react'
import { login } from '../../lib/auth'

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    setError('')
    if (!form.email || !form.password) {
      setError('Please fill in all fields')
      return
    }
    setLoading(true)
    try {
      const data = await login(form.email, form.password)
      if (data.success) {
        window.location.href = '/dashboard'
      } else {
        setError(data.message || 'Login failed')
      }
    } catch {
      setError('Cannot connect to server. Is backend running?')
    }
    setLoading(false)
  }

  const inputStyle = {
    width: '100%', background: 'rgba(255,255,255,0.03)',
    border: '1px solid var(--border)', color: 'var(--white)',
    padding: '1rem 1.25rem', fontSize: '0.95rem',
    fontFamily: 'Space Grotesk,sans-serif', outline: 'none',
  }

  return (
    <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      {/* BG orb */}
      <div style={{ position: 'fixed', top: '30%', left: '50%', transform: 'translate(-50%,-50%)', width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,60,0,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: '440px' }}>
        {/* Logo */}
        <a href="/" style={{ display: 'block', textAlign: 'center', marginBottom: '2.5rem', fontFamily: "'Bebas Neue',sans-serif", fontSize: '2.5rem', letterSpacing: '0.15em', background: 'linear-gradient(135deg,#f0ede8,#f5c842)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', textDecoration: 'none' }}>NEXUS</a>

        <div className="glass-card" style={{ padding: '2.5rem' }}>
          <h1 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '2rem', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>WELCOME BACK</h1>
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginBottom: '2rem' }}>Sign in to your account</p>

          <div style={{ background: 'rgba(245,200,66,0.07)', border: '1px solid rgba(245,200,66,0.2)', padding: '0.75rem 1rem', marginBottom: '1.5rem', color: '#f5c842', fontSize: '0.78rem' }}>
            ⚡ Demo mode available — works without backend
          </div>

          {error && (
            <div style={{ background: 'rgba(255,60,0,0.1)', border: '1px solid rgba(255,60,0,0.3)', padding: '0.875rem 1rem', marginBottom: '1.5rem', color: '#ff6b6b', fontSize: '0.85rem', borderRadius: '2px' }}>
              ⚠ {error}
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)', fontFamily: 'Syne,sans-serif', fontWeight: 700, marginBottom: '0.6rem' }}>Email</label>
              <input type="email" placeholder="you@example.com" value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                onFocus={e => e.currentTarget.style.borderColor = 'var(--accent)'}
                onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
                style={inputStyle} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)', fontFamily: 'Syne,sans-serif', fontWeight: 700, marginBottom: '0.6rem' }}>Password</label>
              <input type="password" placeholder="••••••••" value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                onFocus={e => e.currentTarget.style.borderColor = 'var(--accent)'}
                onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
                style={inputStyle} />
            </div>

            <button className="btn-primary" onClick={handleSubmit} disabled={loading}
              style={{ width: '100%', justifyContent: 'center', border: 'none', opacity: loading ? 0.7 : 1, marginTop: '0.5rem' }}>
              <span>{loading ? 'Signing in...' : 'Sign In →'}</span>
            </button>
          </div>

          <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--muted)', fontSize: '0.88rem' }}>
            Don't have an account?{' '}
            <a href="/register" style={{ color: 'var(--accent)', textDecoration: 'none', fontWeight: 600 }}>Register</a>
          </p>
        </div>
      </div>
    </main>
  )
}
