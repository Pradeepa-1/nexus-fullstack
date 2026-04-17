"use client"
import { useState } from 'react'
import { register } from '../../lib/auth'

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    setError('')
    if (!form.name || !form.email || !form.password) {
      setError('Please fill in all fields')
      return
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }
    if (form.password !== form.confirm) {
      setError('Passwords do not match')
      return
    }
    setLoading(true)
    try {
      const data = await register(form.name, form.email, form.password)
      if (data.success) {
        window.location.href = '/dashboard'
      } else {
        const msg = data.errors ? data.errors[0].msg : data.message
        setError(msg || 'Registration failed')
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

  const fields = [
    { key: 'name', label: 'Full Name', type: 'text', placeholder: 'Alex Johnson' },
    { key: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
    { key: 'password', label: 'Password', type: 'password', placeholder: '••••••••' },
    { key: 'confirm', label: 'Confirm Password', type: 'password', placeholder: '••••••••' },
  ]

  return (
    <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '6rem 2rem 2rem' }}>
      <div style={{ position: 'fixed', top: '30%', right: '20%', width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,200,66,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: '440px' }}>
        <a href="/" style={{ display: 'block', textAlign: 'center', marginBottom: '2.5rem', fontFamily: "'Bebas Neue',sans-serif", fontSize: '2.5rem', letterSpacing: '0.15em', background: 'linear-gradient(135deg,#f0ede8,#f5c842)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', textDecoration: 'none' }}>NEXUS</a>

        <div className="glass-card" style={{ padding: '2.5rem' }}>
          <h1 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '2rem', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>CREATE ACCOUNT</h1>
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginBottom: '2rem' }}>Join NEXUS today</p>

          <div style={{ background: 'rgba(245,200,66,0.07)', border: '1px solid rgba(245,200,66,0.2)', padding: '0.75rem 1rem', marginBottom: '1.5rem', color: '#f5c842', fontSize: '0.78rem' }}>
            ⚡ Demo mode available — works without backend
          </div>

          {error && (
            <div style={{ background: 'rgba(255,60,0,0.1)', border: '1px solid rgba(255,60,0,0.3)', padding: '0.875rem 1rem', marginBottom: '1.5rem', color: '#ff6b6b', fontSize: '0.85rem' }}>
              ⚠ {error}
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {fields.map(f => (
              <div key={f.key}>
                <label style={{ display: 'block', fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)', fontFamily: 'Syne,sans-serif', fontWeight: 700, marginBottom: '0.6rem' }}>{f.label}</label>
                <input type={f.type} placeholder={f.placeholder}
                  value={form[f.key as keyof typeof form]}
                  onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                  onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                  onFocus={e => e.currentTarget.style.borderColor = 'var(--accent)'}
                  onBlur={e => e.currentTarget.style.borderColor = 'var(--border)'}
                  style={inputStyle} />
              </div>
            ))}

            <button className="btn-primary" onClick={handleSubmit} disabled={loading}
              style={{ width: '100%', justifyContent: 'center', border: 'none', opacity: loading ? 0.7 : 1, marginTop: '0.5rem' }}>
              <span>{loading ? 'Creating Account...' : 'Create Account →'}</span>
            </button>
          </div>

          <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--muted)', fontSize: '0.88rem' }}>
            Already have an account?{' '}
            <a href="/login" style={{ color: 'var(--accent)', textDecoration: 'none', fontWeight: 600 }}>Sign In</a>
          </p>
        </div>
      </div>
    </main>
  )
}
