"use client"
export default function Services() {
  const services = [
    {n:'01',t:'Brand Identity',d:'Complete brand systems — from strategy to visual identity. Logos, guidelines, and everything in between.',img:'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?w=600&q=80',tags:['Logo Design','Brand Strategy','Style Guide']},
    {n:'02',t:'Web Design & Dev',d:'High-performance websites that are as beautiful as they are functional. Built for speed and conversion.',img:'https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&q=80',tags:['Next.js','React','Three.js']},
    {n:'03',t:'UI/UX Design',d:'User experiences so intuitive, users forget they\'re using software. Backed by research and testing.',img:'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80',tags:['Figma','Prototyping','User Research']},
    {n:'04',t:'Motion & 3D',d:'Animations and 3D visuals that make your brand unforgettable. From micro-interactions to full motion reels.',img:'https://images.unsplash.com/photo-1618172193763-c511deb635ca?w=600&q=80',tags:['After Effects','Blender','Lottie']},
    {n:'05',t:'Digital Strategy',d:'Data-driven strategies that align creative with business goals. We make sure every pixel has a purpose.',img:'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',tags:['Analytics','SEO','Growth']},
    {n:'06',t:'E-Commerce',d:'Online stores that convert visitors into loyal customers. Beautiful products deserve beautiful presentation.',img:'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80',tags:['Shopify','WooCommerce','Headless']},
  ]
  return (
    <main>
      {/* HERO */}
      <section className="section grid-bg" style={{display:'flex',alignItems:'center'}}>
        <div style={{maxWidth:'1400px',margin:'0 auto',width:'100%'}}>
          <div className="tag" style={{marginBottom:'2rem'}}>What We Do</div>
          <h1 className="big-heading" style={{maxWidth:'900px'}}>
            SERVICES<br/>THAT<br/><span style={{background:'linear-gradient(135deg,var(--accent),var(--gold))',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>DELIVER.</span>
          </h1>
          <p style={{color:'var(--muted)',fontSize:'1.1rem',lineHeight:1.8,maxWidth:'500px',marginTop:'2rem'}}>
            Every service we offer is designed to move the needle — not just look good. We combine strategy, craft, and technology to create work that works.
          </p>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section style={{padding:'2rem 3rem 6rem'}}>
        <div style={{maxWidth:'1400px',margin:'0 auto',display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'1.5rem'}}>
          {services.map(s=>(
            <div key={s.n} className="glass-card reveal" style={{padding:0,overflow:'hidden',cursor:'none'}}>
              <div style={{height:'220px',overflow:'hidden',position:'relative'}}>
                <img src={s.img} alt={s.t} style={{width:'100%',height:'100%',objectFit:'cover',transition:'transform 0.6s ease'}}
                  onMouseEnter={e=>e.currentTarget.style.transform='scale(1.08)'}
                  onMouseLeave={e=>e.currentTarget.style.transform='scale(1)'}/>
                <div style={{position:'absolute',inset:0,background:'linear-gradient(to bottom,transparent 50%,rgba(5,5,8,0.9))'}}/>
                <span style={{position:'absolute',top:'1.5rem',left:'1.5rem',fontFamily:"'Bebas Neue',sans-serif",fontSize:'2.5rem',color:'rgba(255,255,255,0.2)'}}>{s.n}</span>
              </div>
              <div style={{padding:'2rem'}}>
                <h3 style={{fontFamily:'Syne,sans-serif',fontWeight:800,fontSize:'1.2rem',marginBottom:'1rem'}}>{s.t}</h3>
                <p style={{color:'var(--muted)',lineHeight:1.8,fontSize:'0.9rem',marginBottom:'1.5rem'}}>{s.d}</p>
                <div style={{display:'flex',gap:'0.5rem',flexWrap:'wrap'}}>
                  {s.tags.map(tag=>(
                    <span key={tag} style={{padding:'0.25rem 0.75rem',background:'var(--glass)',border:'1px solid var(--border)',fontSize:'0.72rem',letterSpacing:'0.05em',color:'var(--muted)'}}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section style={{padding:'4rem 3rem 6rem',background:'var(--bg2)'}}>
        <div style={{maxWidth:'1400px',margin:'0 auto'}}>
          <div className="section-label reveal"><div className="line"/><span>Our Process</span></div>
          <h2 className="big-heading reveal" style={{fontSize:'clamp(2rem,4vw,4.5rem)',marginBottom:'4rem'}}>HOW WE WORK</h2>
          <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'2rem'}}>
            {[
              {n:'01',t:'Discovery',d:'Deep dive into your brand, goals, audience, and competitive landscape.'},
              {n:'02',t:'Strategy',d:'Define the approach, roadmap, and success metrics before any design begins.'},
              {n:'03',t:'Creation',d:'Craft with intention. Every element purposeful, every decision deliberate.'},
              {n:'04',t:'Launch',d:'Seamless delivery, thorough testing, and ongoing support for your success.'},
            ].map((p,i)=>(
              <div key={p.n} className="reveal" style={{transitionDelay:`${i*0.1}s`}}>
                <div style={{width:'60px',height:'60px',border:'1px solid var(--accent)',display:'flex',alignItems:'center',justifyContent:'center',marginBottom:'1.5rem',fontFamily:"'Bebas Neue',sans-serif",fontSize:'1.5rem',color:'var(--accent)'}}>{p.n}</div>
                <h3 style={{fontFamily:'Syne,sans-serif',fontWeight:700,fontSize:'1.1rem',marginBottom:'0.75rem'}}>{p.t}</h3>
                <p style={{color:'var(--muted)',lineHeight:1.8,fontSize:'0.9rem'}}>{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING TEASE */}
      <section style={{padding:'6rem 3rem'}}>
        <div style={{maxWidth:'1400px',margin:'0 auto',textAlign:'center'}}>
          <div className="section-label reveal" style={{justifyContent:'center'}}><div className="line"/><span>Pricing</span><div className="line"/></div>
          <h2 className="big-heading reveal" style={{fontSize:'clamp(2rem,4vw,4.5rem)',marginBottom:'1.5rem'}}>TRANSPARENT<br/>PRICING</h2>
          <p className="reveal" style={{color:'var(--muted)',maxWidth:'500px',margin:'0 auto 3rem',lineHeight:1.8}}>Every project is unique. We offer flexible engagement models to fit your goals and budget.</p>
          <a href="/contact" className="btn-primary reveal"><span>Get a Custom Quote →</span></a>
        </div>
      </section>
    </main>
  )
}
