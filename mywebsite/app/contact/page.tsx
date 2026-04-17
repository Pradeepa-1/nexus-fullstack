"use client"
import { useState } from 'react'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({name:'',email:'',budget:'',message:''})
  return (
    <main>
      {/* HERO */}
      <section className="section grid-bg" style={{display:'flex',alignItems:'center',minHeight:'50vh'}}>
        <div style={{maxWidth:'1400px',margin:'0 auto',width:'100%'}}>
          <div className="tag" style={{marginBottom:'2rem'}}>Let's Talk</div>
          <h1 className="big-heading">
            START A<br/><span style={{background:'linear-gradient(135deg,var(--accent),var(--gold))',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>PROJECT.</span>
          </h1>
        </div>
      </section>

      {/* FORM + INFO */}
      <section style={{padding:'2rem 3rem 8rem'}}>
        <div style={{maxWidth:'1400px',margin:'0 auto',display:'grid',gridTemplateColumns:'1fr 1.5fr',gap:'6rem',alignItems:'start'}}>
          {/* Left info */}
          <div className="reveal">
            <p style={{color:'var(--muted)',lineHeight:1.9,fontSize:'1rem',marginBottom:'3rem'}}>Have a project in mind? We'd love to hear about it. Send us a message and we'll get back to you within 24 hours.</p>
            <div style={{display:'flex',flexDirection:'column',gap:'2.5rem'}}>
              {[
                {l:'Email',v:'hello@nexus.studio'},
                {l:'Phone',v:'+1 (555) 000-1234'},
                {l:'Location',v:'San Francisco, CA'},
                {l:'Availability',v:'Open for new projects'},
              ].map(({l,v})=>(
                <div key={l}>
                  <p style={{color:'var(--accent)',fontSize:'0.72rem',letterSpacing:'0.25em',textTransform:'uppercase',fontFamily:'Syne,sans-serif',fontWeight:700,marginBottom:'0.5rem'}}>{l}</p>
                  <p style={{fontSize:'1rem',color:'var(--white)'}}>{v}</p>
                </div>
              ))}
            </div>

            {/* Social */}
            <div style={{marginTop:'3rem',paddingTop:'2rem',borderTop:'1px solid var(--border)'}}>
              <p style={{color:'var(--muted)',fontSize:'0.75rem',letterSpacing:'0.2em',textTransform:'uppercase',marginBottom:'1.5rem'}}>Follow Us</p>
              <div style={{display:'flex',gap:'1rem'}}>
                {['Twitter','Instagram','LinkedIn','Dribbble'].map(s=>(
                  <a key={s} href="#" style={{padding:'0.5rem 1rem',border:'1px solid var(--border)',color:'var(--muted)',textDecoration:'none',fontSize:'0.78rem',letterSpacing:'0.05em',transition:'all 0.3s'}}
                    onMouseEnter={e=>{e.currentTarget.style.borderColor='var(--accent)';e.currentTarget.style.color='var(--white)';}}
                    onMouseLeave={e=>{e.currentTarget.style.borderColor='var(--border)';e.currentTarget.style.color='var(--muted)';}}>{s}</a>
                ))}
              </div>
            </div>
          </div>

          {/* Right form */}
          <div className="glass-card reveal" style={{padding:'3rem'}}>
            {sent ? (
              <div style={{textAlign:'center',padding:'4rem 0'}}>
                <div style={{fontSize:'4rem',marginBottom:'1.5rem'}}>✦</div>
                <h3 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'2.5rem',marginBottom:'1rem',color:'var(--gold)'}}>MESSAGE SENT!</h3>
                <p style={{color:'var(--muted)'}}>We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <div>
                <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'2rem',marginBottom:'2.5rem',letterSpacing:'0.05em'}}>TELL US ABOUT<br/>YOUR PROJECT</h2>
                <div style={{display:'flex',flexDirection:'column',gap:'1.5rem'}}>
                  {[
                    {f:'name',l:"Your Name",p:"Alex Johnson",t:'text'},
                    {f:'email',l:"Email Address",p:"alex@company.com",t:'email'},
                    {f:'budget',l:"Project Budget",p:"$10,000 — $50,000",t:'text'},
                  ].map(({f,l,p,t})=>(
                    <div key={f}>
                      <label style={{display:'block',fontSize:'0.72rem',letterSpacing:'0.2em',textTransform:'uppercase',color:'var(--muted)',fontFamily:'Syne,sans-serif',fontWeight:700,marginBottom:'0.75rem'}}>{l}</label>
                      <input type={t} placeholder={p} value={form[f as keyof typeof form]}
                        onChange={e=>setForm({...form,[f]:e.target.value})}
                        style={{width:'100%',background:'rgba(255,255,255,0.03)',border:'1px solid var(--border)',color:'var(--white)',padding:'1rem 1.25rem',fontSize:'0.95rem',fontFamily:'Space Grotesk,sans-serif',outline:'none',transition:'border-color 0.3s'}}
                        onFocus={e=>e.currentTarget.style.borderColor='var(--accent)'}
                        onBlur={e=>e.currentTarget.style.borderColor='var(--border)'}/>
                    </div>
                  ))}
                  <div>
                    <label style={{display:'block',fontSize:'0.72rem',letterSpacing:'0.2em',textTransform:'uppercase',color:'var(--muted)',fontFamily:'Syne,sans-serif',fontWeight:700,marginBottom:'0.75rem'}}>Message</label>
                    <textarea placeholder="Tell us about your project, goals, and timeline..." rows={5} value={form.message}
                      onChange={e=>setForm({...form,message:e.target.value})}
                      style={{width:'100%',background:'rgba(255,255,255,0.03)',border:'1px solid var(--border)',color:'var(--white)',padding:'1rem 1.25rem',fontSize:'0.95rem',fontFamily:'Space Grotesk,sans-serif',outline:'none',resize:'vertical',transition:'border-color 0.3s'}}
                      onFocus={e=>e.currentTarget.style.borderColor='var(--accent)'}
                      onBlur={e=>e.currentTarget.style.borderColor='var(--border)'}/>
                  </div>
                  <button className="btn-primary" onClick={()=>{if(form.name&&form.email)setSent(true);}} style={{width:'100%',justifyContent:'center',border:'none'}}>
                    <span>Send Message →</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <div style={{height:'300px',background:'var(--bg2)',border:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'center',position:'relative',overflow:'hidden'}}>
        <div style={{position:'absolute',inset:0,backgroundImage:'linear-gradient(rgba(255,255,255,0.02) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.02) 1px,transparent 1px)',backgroundSize:'40px 40px'}}/>
        <div style={{textAlign:'center',position:'relative'}}>
          <div style={{width:'16px',height:'16px',background:'var(--accent)',borderRadius:'50%',margin:'0 auto 1rem',boxShadow:'0 0 0 8px rgba(255,60,0,0.2), 0 0 0 16px rgba(255,60,0,0.08)'}}/>
          <p style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'1.5rem',letterSpacing:'0.1em',color:'var(--muted)'}}>SAN FRANCISCO, CA</p>
        </div>
      </div>
    </main>
  )
}
