"use client"
import { useEffect, useState } from 'react'
import { getUser, isLoggedIn, logout, fetchDashboard } from '../../lib/auth'

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [dash, setDash] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isLoggedIn()) {
      window.location.href = '/login'
      return
    }
    const u = getUser()
    setUser(u)
    fetchDashboard().then(data => {
      if (data.success) setDash(data)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const handleLogout = async () => {
    await logout()
    window.location.href = '/'
  }

  if (loading) {
    return (
      <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: '3rem', background: 'linear-gradient(135deg,#f0ede8,#f5c842)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', animation: 'pulse 1.5s ease-in-out infinite' }}>NEXUS</div>
          <p style={{ color: 'var(--muted)', marginTop: '1rem', fontSize: '0.85rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>Loading...</p>
        </div>
      </main>
    )
  }

  const stats = [
    { label: 'Total Projects', value: dash?.data?.totalProjects ?? 0, icon: '◈' },
    { label: 'Active Tasks', value: dash?.data?.activeTasks ?? 0, icon: '◉' },
    { label: 'Notifications', value: dash?.data?.notifications ?? 0, icon: '◆' },
    { label: 'Team Members', value: 4, icon: '◇' },
  ]

  return (
    <main style={{ minHeight: '100vh', padding: '7rem 3rem 4rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div className="tag" style={{ marginBottom: '1rem' }}>Dashboard</div>
            <h1 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 'clamp(2rem,5vw,4rem)', lineHeight: 1 }}>
              WELCOME BACK,<br />
              <span style={{ background: 'linear-gradient(135deg,var(--accent),var(--gold))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{user?.name?.toUpperCase() || 'USER'}</span>
            </h1>
          </div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: '0.85rem', color: 'var(--white)' }}>{user?.name}</p>
              <p style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{user?.email}</p>
            </div>
            <button onClick={handleLogout} className="btn-outline" style={{ border: '1px solid rgba(255,60,0,0.4)', color: 'var(--accent)', fontSize: '0.78rem', padding: '0.6rem 1.25rem', cursor: 'none' }}>
              Logout →
            </button>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
          {stats.map(s => (
            <div key={s.label} className="glass-card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', color: 'var(--accent)', marginBottom: '1rem' }}>{s.icon}</div>
              <div className="stat-number" style={{ fontSize: '3rem' }}>{s.value}</div>
              <p style={{ color: 'var(--muted)', fontSize: '0.82rem', marginTop: '0.5rem', letterSpacing: '0.05em' }}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* Content grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
          {/* Recent Projects */}
          <div className="glass-card">
            <h2 style={{ fontFamily: 'Syne,sans-serif', fontWeight: 700, fontSize: '1rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.5rem', color: 'var(--accent)' }}>Recent Projects</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { name: 'Aurora Studios Rebrand', status: 'Active', progress: 75 },
                { name: 'Flux Platform UI', status: 'Review', progress: 90 },
                { name: 'Zenith Website', status: 'Complete', progress: 100 },
                { name: 'Nova Health App', status: 'Active', progress: 40 },
              ].map(p => (
                <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)' }}>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>{p.name}</p>
                    <div style={{ height: '3px', background: 'var(--border)', borderRadius: '2px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${p.progress}%`, background: p.progress === 100 ? 'var(--gold)' : 'var(--accent)', transition: 'width 1s ease' }} />
                    </div>
                  </div>
                  <span style={{ fontSize: '0.72rem', letterSpacing: '0.1em', color: p.status === 'Complete' ? 'var(--gold)' : p.status === 'Review' ? '#64b5f6' : 'var(--accent)', border: `1px solid`, padding: '0.2rem 0.6rem', flexShrink: 0 }}>{p.status}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Account Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="glass-card">
              <h2 style={{ fontFamily: 'Syne,sans-serif', fontWeight: 700, fontSize: '1rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1.5rem', color: 'var(--accent)' }}>Account Info</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[['Name', user?.name], ['Email', user?.email], ['Member Since', user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Today'], ['Plan', 'Pro']].map(([l, v]) => (
                  <div key={l} style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border)' }}>
                    <span style={{ color: 'var(--muted)', fontSize: '0.82rem' }}>{l}</span>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="glass-card" style={{ background: 'linear-gradient(135deg,rgba(255,60,0,0.08),rgba(245,200,66,0.05))' }}>
              <p style={{ fontFamily: 'Syne,sans-serif', fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>🚀 Need a new project?</p>
              <p style={{ color: 'var(--muted)', fontSize: '0.82rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>Start a conversation with our team today.</p>
              <a href="/contact" className="btn-primary" style={{ fontSize: '0.78rem', padding: '0.6rem 1.25rem' }}><span>Contact Us →</span></a>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
