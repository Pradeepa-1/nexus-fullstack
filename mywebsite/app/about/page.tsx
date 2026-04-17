"use client"
export default function About() {
  const team = [
    {name:'Alex Rivera',role:'Founder & Creative Director',img:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80'},
    {name:'Mia Chen',role:'Lead Designer',img:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80'},
    {name:'Jordan Park',role:'Tech Director',img:'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80'},
    {name:'Sam Torres',role:'Strategy Lead',img:'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80'},
  ]
  const values = [
    {n:'01',t:'Bold Thinking',d:'We challenge conventions and push boundaries to create work that stands apart from the ordinary.'},
    {n:'02',t:'Craft First',d:'Every pixel, every interaction is meticulously designed. We obsess over details so you don\'t have to.'},
    {n:'03',t:'Results Driven',d:'Beautiful work that converts. We measure success in real business outcomes, not just aesthetics.'},
    {n:'04',t:'True Partnership',d:'Your success is our success. We work as an extension of your team, not just a vendor.'},
  ]
  return (
    <main>
      {/* HERO */}
      <section className="section" style={{display:'flex',flexDirection:'column',justifyContent:'center',position:'relative',overflow:'hidden'}}>
        <div style={{position:'absolute',top:'50%',right:'-5%',transform:'translateY(-50%)',width:'500px',height:'500px',border:'1px solid var(--border)',borderRadius:'50%',animation:'spin-slow 30s linear infinite',opacity:0.3}}/>
        <div style={{position:'absolute',top:'50%',right:'2%',transform:'translateY(-50%)',width:'350px',height:'350px',border:'1px solid rgba(255,60,0,0.2)',borderRadius:'50%',animation:'spin-slow 20s linear infinite reverse',opacity:0.4}}/>
        <div style={{maxWidth:'1400px',margin:'0 auto',width:'100%'}}>
          <div className="tag" style={{marginBottom:'2rem'}}>About Us</div>
          <h1 className="big-heading" style={{maxWidth:'800px',lineHeight:1}}>
            WE ARE<br/><span style={{background:'linear-gradient(135deg,var(--accent),var(--gold))',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>NEXUS.</span>
          </h1>
          <div className="accent-line"/>
          <p style={{color:'var(--muted)',fontSize:'1.2rem',lineHeight:1.9,maxWidth:'600px',marginTop:'1rem'}}>
            Born from a simple belief: extraordinary design changes everything. Since 2016, we've been redefining what's possible in digital — one project at a time.
          </p>
        </div>
      </section>

      {/* IMAGE + STORY */}
      <section style={{padding:'2rem 3rem 6rem'}}>
        <div style={{maxWidth:'1400px',margin:'0 auto',display:'grid',gridTemplateColumns:'1fr 1fr',gap:'5rem',alignItems:'center'}}>
          <div className="img-block reveal" style={{height:'600px',position:'relative'}}>
            <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80" alt="Studio" style={{width:'100%',height:'100%',objectFit:'cover'}}/>
            <div style={{position:'absolute',bottom:'-1.5rem',right:'-1.5rem',background:'var(--accent)',padding:'1.5rem 2rem'}}>
              <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'3rem',lineHeight:1,color:'#fff'}}>2016</div>
              <p style={{color:'rgba(255,255,255,0.8)',fontSize:'0.8rem',letterSpacing:'0.1em'}}>FOUNDED</p>
            </div>
          </div>
          <div className="reveal">
            <div className="section-label"><div className="line"/><span>Our Story</span></div>
            <h2 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'3rem',marginBottom:'2rem',lineHeight:1.1}}>BUILT ON PASSION,<br/>FUELED BY PURPOSE</h2>
            <p style={{color:'var(--muted)',lineHeight:1.9,marginBottom:'1.5rem'}}>We started as a small team of designers and developers who believed that the gap between great design and great technology was holding businesses back. So we built the agency we always wished existed.</p>
            <p style={{color:'var(--muted)',lineHeight:1.9,marginBottom:'2.5rem'}}>Today, we work with startups disrupting industries and established brands reinventing themselves. Every project is personal. Every outcome matters.</p>
            <a href="/contact" className="btn-primary"><span>Work With Us →</span></a>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section style={{padding:'4rem 3rem 6rem',background:'var(--bg2)'}}>
        <div style={{maxWidth:'1400px',margin:'0 auto'}}>
          <div className="section-label reveal"><div className="line"/><span>Our Values</span></div>
          <h2 className="big-heading reveal" style={{fontSize:'clamp(2rem,4vw,4.5rem)',marginBottom:'4rem'}}>WHAT DRIVES US</h2>
          <div style={{display:'grid',gridTemplateColumns:'repeat(2,1fr)',gap:'1.5rem'}}>
            {values.map(v=>(
              <div key={v.n} className="glass-card reveal" style={{display:'flex',gap:'2rem',alignItems:'flex-start'}}>
                <span style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'3rem',color:'var(--accent)',lineHeight:1,flexShrink:0}}>{v.n}</span>
                <div>
                  <h3 style={{fontFamily:'Syne,sans-serif',fontWeight:700,fontSize:'1.1rem',marginBottom:'0.75rem',letterSpacing:'0.05em'}}>{v.t}</h3>
                  <p style={{color:'var(--muted)',lineHeight:1.8,fontSize:'0.9rem'}}>{v.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section style={{padding:'6rem 3rem'}}>
        <div style={{maxWidth:'1400px',margin:'0 auto'}}>
          <div className="section-label reveal"><div className="line"/><span>The Team</span></div>
          <h2 className="big-heading reveal" style={{fontSize:'clamp(2rem,4vw,4.5rem)',marginBottom:'4rem'}}>MEET THE CREW</h2>
          <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'2rem'}}>
            {team.map(m=>(
              <div key={m.name} className="reveal" style={{textAlign:'center'}}>
                <div style={{width:'100%',paddingBottom:'120%',position:'relative',marginBottom:'1.5rem',overflow:'hidden'}}>
                  <img src={m.img} alt={m.name} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',filter:'grayscale(30%)',transition:'filter 0.4s,transform 0.4s'}}
                    onMouseEnter={e=>{e.currentTarget.style.filter='grayscale(0%)';e.currentTarget.style.transform='scale(1.05)';}}
                    onMouseLeave={e=>{e.currentTarget.style.filter='grayscale(30%)';e.currentTarget.style.transform='scale(1)';}}/>
                </div>
                <h3 style={{fontFamily:'Syne,sans-serif',fontWeight:700,fontSize:'1rem',marginBottom:'0.35rem'}}>{m.name}</h3>
                <p style={{color:'var(--accent)',fontSize:'0.8rem',letterSpacing:'0.1em',textTransform:'uppercase'}}>{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
