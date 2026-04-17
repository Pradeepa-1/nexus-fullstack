"use client"
export default function Home() {
  return (
    <main>
      <section className="section grid-bg" style={{display:'flex',flexDirection:'column',justifyContent:'center',minHeight:'100vh',padding:'0 3rem',overflow:'hidden',position:'relative'}}>
        <div style={{position:'absolute',top:'-20%',right:'-10%',width:'600px',height:'600px',borderRadius:'50%',background:'radial-gradient(circle, rgba(255,60,0,0.12) 0%, transparent 70%)',pointerEvents:'none'}}/>
        <div style={{position:'absolute',bottom:'-10%',left:'-5%',width:'400px',height:'400px',borderRadius:'50%',background:'radial-gradient(circle, rgba(245,200,66,0.08) 0%, transparent 70%)',pointerEvents:'none'}}/>
        <div style={{maxWidth:'1400px',margin:'0 auto',width:'100%',paddingTop:'6rem'}}>
          <div className="tag" style={{marginBottom:'2rem',animation:'fadeUp 0.6s ease forwards',opacity:0}}>Est. 2020 — San Francisco</div>
          <h1 className="big-heading" style={{animation:'fadeUp 0.8s 0.2s ease forwards',opacity:0,maxWidth:'900px'}}>
            <span style={{display:'block'}}>WE BUILD</span>
            <span style={{display:'block',background:'linear-gradient(135deg,var(--accent),var(--gold))',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>DIGITAL</span>
            <span style={{display:'block'}}>LEGENDS.</span>
          </h1>
          <div style={{display:'flex',gap:'3rem',marginTop:'3rem',alignItems:'flex-end',flexWrap:'wrap'}}>
            <p style={{color:'var(--muted)',fontSize:'1.1rem',lineHeight:1.8,maxWidth:'480px',animation:'fadeUp 0.8s 0.4s ease forwards',opacity:0}}>
              Award-winning creative agency crafting immersive digital experiences. From branding to web — we transform visions into unforgettable realities.
            </p>
            <div style={{display:'flex',gap:'1rem',animation:'fadeUp 0.8s 0.6s ease forwards',opacity:0}}>
              <a href="/portfolio" className="btn-primary"><span>View Work →</span></a>
              <a href="/about" className="btn-outline">Our Story</a>
            </div>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'2rem',marginTop:'5rem',paddingTop:'3rem',borderTop:'1px solid var(--border)',animation:'fadeUp 0.8s 0.8s ease forwards',opacity:0}}>
            {[['150+','Projects Delivered'],['98%','Client Satisfaction'],['12+','Industry Awards'],['8','Years Experience']].map(([n,l])=>(
              <div key={n}>
                <div className="stat-number">{n}</div>
                <p style={{color:'var(--muted)',fontSize:'0.85rem',marginTop:'0.5rem',letterSpacing:'0.05em'}}>{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="marquee-wrapper" style={{borderTop:'1px solid var(--border)',borderBottom:'1px solid var(--border)',background:'var(--bg2)'}}>
        <div className="marquee-track">
          {['Branding','Web Design','Motion','Strategy','UI/UX','Development','Identity','Digital','Creative','Innovation','Branding','Web Design','Motion','Strategy','UI/UX','Development','Identity','Digital','Creative','Innovation'].map((t,i)=>(
            <span key={i} className="marquee-item">{t} <span style={{color:'var(--accent)',fontSize:'2rem',verticalAlign:'middle',WebkitTextFillColor:'var(--accent)'}}>✦</span></span>
          ))}
        </div>
      </div>

      <section className="section" style={{padding:'6rem 3rem'}}>
        <div style={{maxWidth:'1400px',margin:'0 auto'}}>
          <div className="section-label reveal"><div className="line"/><span>Featured Work</span></div>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',marginBottom:'3rem',flexWrap:'wrap',gap:'1rem'}}>
            <h2 className="big-heading reveal" style={{fontSize:'clamp(2.5rem,5vw,5rem)'}}>SELECTED<br/>PROJECTS</h2>
            <a href="/portfolio" className="btn-outline reveal">All Projects →</a>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1.5rem'}}>
            <div className="img-block reveal" style={{height:'500px',position:'relative',gridRow:'span 2'}}>
              <img src="https://images.unsplash.com/photo-1634942537034-2531766767d1?w=800&q=80" alt="Project 1" style={{width:'100%',height:'100%',objectFit:'cover'}}/>
              <div style={{position:'absolute',inset:0,background:'linear-gradient(to top, rgba(5,5,8,0.9) 0%, transparent 60%)'}}/>
              <div style={{position:'absolute',bottom:'2rem',left:'2rem'}}>
                <span className="tag" style={{fontSize:'0.65rem',marginBottom:'0.75rem',display:'block'}}>Branding</span>
                <h3 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'2rem',letterSpacing:'0.05em'}}>AURORA STUDIOS</h3>
                <p style={{color:'var(--muted)',fontSize:'0.85rem',marginTop:'0.25rem'}}>Brand Identity & Strategy</p>
              </div>
            </div>
            <div className="img-block reveal" style={{height:'240px',position:'relative'}}>
              <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80" alt="Project 2" style={{width:'100%',height:'100%',objectFit:'cover'}}/>
              <div style={{position:'absolute',inset:0,background:'linear-gradient(to top, rgba(5,5,8,0.9) 0%, transparent 60%)'}}/>
              <div style={{position:'absolute',bottom:'1.5rem',left:'1.5rem'}}>
                <span className="tag" style={{fontSize:'0.65rem',marginBottom:'0.5rem',display:'block'}}>UI/UX</span>
                <h3 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'1.5rem'}}>FLUX PLATFORM</h3>
              </div>
            </div>
            <div className="img-block reveal" style={{height:'240px',position:'relative'}}>
              <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80" alt="Project 3" style={{width:'100%',height:'100%',objectFit:'cover'}}/>
              <div style={{position:'absolute',inset:0,background:'linear-gradient(to top, rgba(5,5,8,0.9) 0%, transparent 60%)'}}/>
              <div style={{position:'absolute',bottom:'1.5rem',left:'1.5rem'}}>
                <span className="tag" style={{fontSize:'0.65rem',marginBottom:'0.5rem',display:'block'}}>Web</span>
                <h3 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'1.5rem'}}>ZENITH REALTY</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{background:'var(--accent)',padding:'4rem 3rem',position:'relative',overflow:'hidden'}}>
        <div style={{position:'absolute',top:0,right:0,width:'400px',height:'100%',background:'rgba(0,0,0,0.1)',clipPath:'polygon(20% 0, 100% 0, 100% 100%, 0% 100%)'}}/>
        <div style={{maxWidth:'1400px',margin:'0 auto',display:'flex',alignItems:'center',justifyContent:'space-between',flexWrap:'wrap',gap:'2rem',position:'relative'}}>
          <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'clamp(2rem,4vw,4rem)',letterSpacing:'0.05em',color:'#fff',lineHeight:1}}>READY TO BUILD<br/>SOMETHING LEGENDARY?</h2>
          <a href="/contact" style={{display:'inline-flex',alignItems:'center',gap:'0.75rem',padding:'1.2rem 3rem',background:'#000',color:'#fff',textDecoration:'none',fontFamily:'Syne,sans-serif',fontWeight:700,fontSize:'0.9rem',letterSpacing:'0.15em',textTransform:'uppercase'}}>START A PROJECT →</a>
        </div>
      </section>
    </main>
  )
}
