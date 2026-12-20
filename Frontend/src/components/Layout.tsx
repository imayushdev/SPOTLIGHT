import {Link,NavLink,useNavigate} from 'react-router-dom';import {motion,AnimatePresence} from 'framer-motion';import {Ticket,UserRound,LogOut,Clapperboard} from 'lucide-react';import {useApp} from '../context/AppContext';
export function Logo(){return <Link to="/" className="brand"><svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M16 3v8M8.3 7.3l5.2 7.1M23.7 7.3l-5.2 7.1" stroke="#E5B567" strokeWidth="1.7" strokeLinecap="round"/><path d="M6 17.5h20L29 28H3l3-10.5Z" fill="url(#beam)" opacity=".9"/><path d="M11 17.5 8 28M21 17.5l3 10.5" stroke="#E5B567" strokeWidth=".8" opacity=".6"/><defs><linearGradient id="beam" x1="16" y1="17" x2="16" y2="28" gradientUnits="userSpaceOnUse"><stop stopColor="#E5B567" stopOpacity=".32"/><stop offset="1" stopColor="#E5B567" stopOpacity="0"/></linearGradient></defs></svg><span>spotlight<span className="brand-period">.</span></span></Link>}
export function Layout({children}:{children:React.ReactNode}){const {profile,signOut,notice}=useApp();const nav=useNavigate();return <div className="app-shell"><header className="topbar"><Logo/><div className="nav-credit">An elevated way to experience cinema <span>·</span> by Ayush Sharma</div><nav><NavLink to="/" end>Discover</NavLink>{profile?<><NavLink to="/bookings"><Ticket size={15}/> My tickets</NavLink><button className="nav-user" onClick={()=>{signOut();nav('/')}} title="Sign out"><span className="avatar">{profile.name.slice(0,1).toUpperCase()}</span><span className="hide-mobile">{profile.name.split(' ')[0]}</span><LogOut size={14}/></button></>:<Link className="sign-in-link" to="/login"><UserRound size={15}/> Sign in</Link>}</nav></header><main>{children}</main><footer className="footer">
  <div className="footer-brand">
    <Logo />
    <span>Stories worth stepping out for.</span>
  </div>

  <div className="footer-credit">
    Crafted &amp; Developed by <strong>Ayush Sharma</strong>
    <div className="footer-links" style={{ display: 'flex', gap: '14px', alignItems: 'center', marginTop: '6px' }}>
      <a
        href="https://github.com/imayushdev"
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
        title="GitHub"
        style={{ display: 'inline-flex', alignItems: 'center' }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
        </svg>
      </a>

      <a
        href="https://www.linkedin.com/in/imayushdev/"
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
        title="LinkedIn"
        style={{ display: 'inline-flex', alignItems: 'center' }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      </a>


    </div>
  </div>

  <span className="copyright">© {new Date().getFullYear()} Spotlight Cinema</span>
</footer>

<AnimatePresence>
  {notice && (
    <motion.div
      className="toast"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
    >
      <span className="toast-dot" />
      {notice}
    </motion.div>
  )}
</AnimatePresence>
</div>
}

