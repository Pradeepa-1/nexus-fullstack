import './globals.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <title>NEXUS — Creative Digital Agency</title>
        <meta name="description" content="We craft extraordinary digital experiences." />
      </head>
      <body>
        <div className="cursor" id="cursor" suppressHydrationWarning />
        <div className="cursor-ring" id="cursorRing" suppressHydrationWarning />
        <nav>
          <a href="/" className="nav-logo">NEXUS</a>
          <ul className="nav-links">
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/portfolio">Portfolio</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
          <div style={{display:'flex',alignItems:'center',gap:'0.75rem'}}>
            <a href="/login" className="btn-nav-login">
              Login
            </a>
            <a href="/register" className="btn-primary" style={{padding:'0.55rem 1.25rem',fontSize:'0.75rem'}}>
              <span>Register →</span>
            </a>
          </div>
        </nav>
        {children}
        <footer>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:'3rem'}}>
            <div>
              <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:'2rem',letterSpacing:'0.15em',background:'linear-gradient(135deg,#f0ede8,#f5c842)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',marginBottom:'1rem'}}>NEXUS</div>
              <p style={{color:'var(--muted)',lineHeight:1.8,fontSize:'0.9rem'}}>We craft extraordinary digital experiences that captivate, convert, and create lasting impressions.</p>
            </div>
            <div>
              <p style={{fontFamily:'Syne,sans-serif',fontWeight:700,letterSpacing:'0.15em',textTransform:'uppercase',fontSize:'0.75rem',color:'var(--accent)',marginBottom:'1.5rem'}}>Navigation</p>
              <div style={{display:'flex',flexDirection:'column',gap:'0.75rem'}}>
                {[['Home','/'],['About','/about'],['Services','/services'],['Portfolio','/portfolio'],['Contact','/contact']].map(([l,h])=>(
                  <a key={l} href={h} style={{color:'var(--muted)',textDecoration:'none',fontSize:'0.9rem'}}>{l}</a>
                ))}
              </div>
            </div>
            <div>
              <p style={{fontFamily:'Syne,sans-serif',fontWeight:700,letterSpacing:'0.15em',textTransform:'uppercase',fontSize:'0.75rem',color:'var(--accent)',marginBottom:'1.5rem'}}>Contact</p>
              <p style={{color:'var(--muted)',fontSize:'0.9rem',lineHeight:2}}>hello@nexus.studio<br/>+1 (555) 000-1234<br/>San Francisco, CA</p>
            </div>
          </div>
          <div style={{marginTop:'3rem',paddingTop:'2rem',borderTop:'1px solid var(--border)',display:'flex',justifyContent:'space-between',color:'var(--muted)',fontSize:'0.78rem'}}>
            <span>© 2025 NEXUS. All rights reserved.</span>
            <span>Crafted with precision & passion</span>
          </div>
        </footer>
        <script dangerouslySetInnerHTML={{__html:`
          var cursor=document.getElementById('cursor');
          var ring=document.getElementById('cursorRing');
          var mx=0,my=0,rx=0,ry=0;
          document.addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;if(cursor)cursor.style.transform='translate('+(mx-6)+'px,'+(my-6)+'px)';});
          function anim(){rx+=(mx-rx)*0.12;ry+=(my-ry)*0.12;if(ring)ring.style.transform='translate('+(rx-20)+'px,'+(ry-20)+'px)';requestAnimationFrame(anim);}
          anim();
          var obs=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting)e.target.classList.add('visible');});},{threshold:0.1});
          document.querySelectorAll('.reveal').forEach(function(el){obs.observe(el);});
        `}}/>
      </body>
    </html>
  )
}
