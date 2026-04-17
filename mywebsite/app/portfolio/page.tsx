"use client"
export default function Portfolio() {
  const projects = [
    {t:'Aurora Studios',c:'Brand Identity',y:'2024',img:'https://images.unsplash.com/photo-1634942537034-2531766767d1?w=800&q=80',size:'large'},
    {t:'Flux Platform',c:'UI/UX Design',y:'2024',img:'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80',size:'small'},
    {t:'Zenith Realty',c:'Web Design',y:'2023',img:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',size:'small'},
    {t:'Onyx Finance',c:'Digital Strategy',y:'2024',img:'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',size:'medium'},
    {t:'Prism Fashion',c:'E-Commerce',y:'2023',img:'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80',size:'medium'},
    {t:'Nova Health',c:'Brand + Web',y:'2024',img:'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80',size:'large'},
    {t:'Lumen Studio',c:'Motion Design',y:'2023',img:'https://images.unsplash.com/photo-1618172193763-c511deb635ca?w=800&q=80',size:'small'},
    {t:'Peak Ventures',c:'Brand Identity',y:'2022',img:'https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?w=800&q=80',size:'small'},
  ]
  return (
    <main>
      {/* HERO */}
      <section className="section grid-bg" style={{display:'flex',alignItems:'center',minHeight:'60vh'}}>
        <div style={{maxWidth:'1400px',margin:'0 auto',width:'100%'}}>
          <div className="tag" style={{marginBottom:'2rem'}}>Our Work</div>
          <h1 className="big-heading">CASE<br/><span style={{background:'linear-gradient(135deg,var(--accent),var(--gold))',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>STUDIES</span></h1>
          <p style={{color:'var(--muted)',fontSize:'1.1rem',lineHeight:1.8,maxWidth:'500px',marginTop:'2rem'}}>150+ projects delivered. Each one a story of transformation — and results that speak louder than promises.</p>
        </div>
      </section>

      {/* MASONRY GRID */}
      <section style={{padding:'2rem 3rem 6rem'}}>
        <div style={{maxWidth:'1400px',margin:'0 auto',columns:'3',gap:'1.5rem'}}>
          {projects.map((p,i)=>(
            <div key={p.t} className="reveal" style={{breakInside:'avoid',marginBottom:'1.5rem',position:'relative',overflow:'hidden',cursor:'none',display:'block',
              height: p.size==='large'?'500px':p.size==='medium'?'380px':'260px'}}>
              <img src={p.img} alt={p.t} style={{width:'100%',height:'100%',objectFit:'cover',display:'block',transition:'transform 0.6s ease'}}
                onMouseEnter={e=>e.currentTarget.style.transform='scale(1.06)'}
                onMouseLeave={e=>e.currentTarget.style.transform='scale(1)'}/>
              <div style={{position:'absolute',inset:0,background:'linear-gradient(to top, rgba(5,5,8,0.95) 0%, rgba(5,5,8,0.4) 50%, transparent 100%)',opacity:0,transition:'opacity 0.4s'}}
                onMouseEnter={e=>e.currentTarget.style.opacity='1'}
                onMouseLeave={e=>e.currentTarget.style.opacity='0'}/>
              <div style={{position:'absolute',bottom:'1.5rem',left:'1.5rem',right:'1.5rem'}}>
                <span className="tag" style={{fontSize:'0.65rem',marginBottom:'0.5rem',display:'inline-block'}}>{p.c}</span>
                <h3 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'1.8rem',letterSpacing:'0.05em'}}>{p.t}</h3>
                <p style={{color:'var(--muted)',fontSize:'0.8rem',marginTop:'0.25rem'}}>{p.y}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{padding:'4rem 3rem 6rem',background:'var(--bg2)'}}>
        <div style={{maxWidth:'1400px',margin:'0 auto'}}>
          <div className="section-label reveal"><div className="line"/><span>Testimonials</span></div>
          <h2 className="big-heading reveal" style={{fontSize:'clamp(2rem,4vw,4rem)',marginBottom:'3rem'}}>WHAT CLIENTS SAY</h2>
          <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'1.5rem'}}>
            {[
              {q:'Nexus completely transformed our brand. Revenue up 40% in 6 months after the rebrand.',name:'Sarah K.',role:'CEO, Aurora Studios',img:'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80'},
              {q:'The most talented team we\'ve worked with. They delivered 2 weeks early and exceeded every expectation.',name:'Marcus L.',role:'CTO, Flux Platform',img:'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80'},
              {q:'Our conversion rate doubled after the new website. Nexus doesn\'t just design — they deliver results.',name:'Priya M.',role:'Founder, Nova Health',img:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80'},
            ].map(t=>(
              <div key={t.name} className="glass-card reveal">
                <div style={{fontSize:'3rem',color:'var(--accent)',fontFamily:'serif',lineHeight:1,marginBottom:'1rem'}}>"</div>
                <p style={{color:'var(--white)',lineHeight:1.8,marginBottom:'2rem',fontSize:'0.95rem'}}>{t.q}</p>
                <div style={{display:'flex',alignItems:'center',gap:'1rem'}}>
                  <img src={t.img} alt={t.name} style={{width:'48px',height:'48px',borderRadius:'50%',objectFit:'cover'}}/>
                  <div>
                    <p style={{fontFamily:'Syne,sans-serif',fontWeight:700,fontSize:'0.9rem'}}>{t.name}</p>
                    <p style={{color:'var(--muted)',fontSize:'0.8rem'}}>{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
