import { useState, useEffect } from 'react';

export function App() {
  const [theme, setTheme] = useState('moonlitAura');
  const [showThemeDropdown, setShowThemeDropdown] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem('onefin-theme') || 'moonlitAura';
    setTheme(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem('onefin-theme', theme);
  }, [theme]);

  // 3-SECOND SLIDES
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 5);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const themes = {
    pastel: {
      bg: 'linear-gradient(135deg, #fef3f2 0%, #fde8e3 50%, #fee2e2 100%)',
      text: '#9f1239',
      subtext: '#92400e',
      accent: '#ef4444',
      glass: 'rgba(255,255,255,0.95)',
      glassDark: 'rgba(255,255,255,0.12)',
      blur: '20px',
      pattern: 'radial-gradient(circle at 20% 80%, rgba(255,107,107,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,171,107,0.1) 0%, transparent 50%), radial-gradient(circle at 40% 40%, rgba(255,195,107,0.1) 0%, transparent 50%)'
    },
    vibrant: {
      bg: 'linear-gradient(135deg, #8b5cf6 0%, #06b6d4 50%, #10b981 100%)',
      text: '#ffffff',
      subtext: '#e0e7ff',
      accent: '#a855f7',
      glass: 'rgba(255,255,255,0.15)',
      glassDark: 'rgba(255,255,255,0.08)',
      blur: '30px',
      pattern: 'radial-gradient(circle at 20% 80%, rgba(168,85,247,0.2) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(6,182,212,0.2) 0%, transparent 50%), radial-gradient(circle at 40% 40%, rgba(16,185,129,0.2) 0%, transparent 50%)'
    },
    moonlitAura: {
      bg: 'linear-gradient(135deg, #eef2ff 0%, #e0e7ff 45%, #f5f3ff 100%)',
      text: '#312e81',
      subtext: '#4338ca',
      accent: '#a5b4fc',
      accentSoft: '#c7d2fe',
      glass: 'rgba(255,255,255,0.85)',
      glassDark: 'rgba(99,102,241,0.12)',
      blur: '24px',
      pattern: 'radial-gradient(circle at 15% 25%, rgba(255,255,255,0.35) 0%, transparent 40%), radial-gradient(circle at 75% 30%, rgba(224,231,255,0.35) 0%, transparent 45%), radial-gradient(circle at 40% 80%, rgba(199,210,254,0.4) 0%, transparent 50%)'
    }
  };

  const t = themes[theme];
  const changeTheme = (newTheme) => {
    setTheme(newTheme);
    setShowThemeDropdown(false);
  };

  const products = [
    { id: 0, bg: '#a5b4fc', icon: '💎' },
    { id: 1, bg: '#c7d2fe', icon: '📱' },
    { id: 2, bg: '#e0e7ff', icon: '💳' },
    { id: 3, bg: '#f5f3ff', icon: '🛒' },
    { id: 4, bg: '#eef2ff', icon: '⭐' }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: `${t.bg}, ${t.pattern}`,
      fontFamily: 'system-ui, -apple-system, sans-serif',
      overflow: 'hidden',
      position: 'relative',
      transition: 'background 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
    }}>
      {/* FLOATING PARTICLES */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
        pointerEvents: 'none', zIndex: 1
      }}>
        {[...Array(12)].map((_, i) => (
          <div key={i} style={{
            position: 'absolute', width: '4px', height: '4px',
            background: t.accentSoft || t.accent + '80',
            borderRadius: '50%',
            top: `${20 + Math.random() * 60}%`,
            left: `${Math.random() * 100}%`,
            animation: `float ${4 + i * 0.3}s ease-in-out infinite`,
            animationDelay: `${i * 0.2}s`
          }} />
        ))}
      </div>

      {/* THEME TOGGLE BUTTON */}
      <button 
        style={{
          position: 'fixed', top: '120px', right: '24px',
          width: '52px', height: '52px', borderRadius: '50%',
          border: `1px solid ${t.accent}30`, background: t.glassDark,
          backdropFilter: `blur(${t.blur})`, WebkitBackdropFilter: `blur(${t.blur})`,
          color: t.text, fontSize: '18px', cursor: 'pointer', zIndex: 1000,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 8px 25px rgba(0,0,0,0.2)', transition: 'all 0.3s ease',
          opacity: 0, transform: 'scale(0.5)', animation: 'fadeInUp 0.6s ease-out 0.2s forwards'
        }}
        onClick={() => setShowThemeDropdown(!showThemeDropdown)}
        onMouseOver={(e) => {
          e.target.style.transform = 'scale(1.05)';
          e.target.style.boxShadow = `0 12px 35px ${t.accent}30`;
        }}
        onMouseOut={(e) => {
          e.target.style.transform = 'scale(1)';
          e.target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.2)';
        }}
      >🎨</button>

      {/* THEME DROPDOWN */}
      {showThemeDropdown && (
        <div style={{
          position: 'fixed', top: '85px', right: '24px',
          background: t.glass, backdropFilter: `blur(${t.blur})`,
          WebkitBackdropFilter: `blur(${t.blur})`, borderRadius: '20px',
          padding: '12px', boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
          border: `1px solid ${t.accent}20`, minWidth: '160px', zIndex: 999
        }}>
          {Object.keys(themes).map((themeName) => (
            <button key={themeName} onClick={() => changeTheme(themeName)}
              style={{
                width: '100%', padding: '10px 14px', borderRadius: '12px',
                border: theme === themeName ? `2px solid ${themes[themeName].accent}` : 'none',
                background: theme === themeName ? `${themes[themeName].accent}15` : 'transparent',
                color: themes[themeName].text, textAlign: 'left', fontWeight: '500',
                fontSize: '14px', cursor: 'pointer', transition: 'all 0.2s ease',
                marginBottom: '4px'
              }}>
              {themeName.replace('-', ' ').toUpperCase()}
            </button>
          ))}
        </div>
      )}

      {/* NAVBAR */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0,
        background: t.glass,
        backdropFilter: `blur(${t.blur})`,
        WebkitBackdropFilter: `blur(${t.blur})`, padding: '20px 40px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        zIndex: 100, boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
        borderBottom: `1px solid ${t.accent}20`,
        opacity: 0, transform: 'translateY(-100%)', animation: 'slideDown 0.6s ease-out 0.4s forwards'
      }}>
        <h2 style={{ margin: 0, fontSize: '28px', fontWeight: '700', color: t.text }}>
          OneFin Store
        </h2>
        <div style={{display: 'flex', gap: '20px'}}>
          <a href="#" style={{color: t.text, fontWeight: '500', textDecoration: 'none'}}>Shop</a>
          <a href="#" style={{color: t.text, fontWeight: '500', textDecoration: 'none'}}>About</a>
          <a href="#" style={{color: t.text, fontWeight: '500', textDecoration: 'none'}}>Contact</a>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main style={{
        display: 'flex',
        alignItems: 'center',   // 🔑 NOT center
        justifyContent: 'space-between',
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '125px 40px 60px',  // 🔑 reduced top padding
        gap: '80px',
        minHeight: '70vh',
        position: 'relative',
        zIndex: 10
      }}>
        {/* LEFT TEXT ANIMATIONS */}
        <div style={{ flex: 1, maxWidth: '500px', opacity: 0, transform: 'translateX(-60px)', animation: 'slideInLeft 1s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.5s forwards' }}>
          <h1 style={{
            fontSize: '100px', lineHeight: '1', fontWeight: '900', color: t.text,
            margin: '0 0 32px 0', letterSpacing: '-0.02em',
            textShadow: `0 0 20px ${t.accent}40`,
            opacity: 0, transform: 'translateY(40px)', animation: 'fadeUp 0.9s ease-out 0.8s forwards'
          }}>OneFin</h1>
          <p style={{
            fontSize: '28px', color: t.subtext, lineHeight: '1.5',
            margin: '0 0 48px 0', fontWeight: '400',
            opacity: 0, transform: 'translateY(25px)', animation: 'fadeUp 0.9s ease-out 1.1s forwards'
          }}>Dynamic pricing stories</p>
          <button style={{
            background: `linear-gradient(135deg, ${t.accent}, ${t.accentSoft || t.accent + '80'})`,
            color: 'white', border: 'none', padding: '20px 40px',
            fontSize: '20px', fontWeight: '700', borderRadius: '50px', cursor: 'pointer',
            boxShadow: `0 20px 40px ${t.accent}30, inset 0 1px 0 rgba(255,255,255,0.3)`,
            transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            opacity: 0, transform: 'translateY(40px)', animation: 'fadeUp 0.9s ease-out 1.4s forwards'
          }}
          onMouseOver={(e) => {
            e.target.style.transform = 'translateY(-8px) scale(1.02)';
            e.target.style.boxShadow = `0 30px 60px ${t.accent}40`;
          }}
          onMouseOut={(e) => {
            e.target.style.transform = 'translateY(0) scale(1)';
            e.target.style.boxShadow = `0 20px 40px ${t.accent}30`;
          }}>
            Shop Collection
          </button>
        </div>

        {/* FIXED SLIDER - SLIDES IN PLACE */}
        <div style={{
          flex: 1,
          position: 'relative',
          opacity: 0,
          animation: 'slideInRight 1.2s ease-out 0.8s forwards',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div style={{
            width: '100%',
            maxWidth: '520px',
            height: '420px',
            overflow: 'hidden',
            position: 'relative'
          }}>
            <div style={{
              display: 'flex',
              height: '100%',
              transform: `translateX(-${currentSlide * 20}%)`,  // 100%/5 = 20% per slide
              transition: 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
              width: '500%'  // 5 cards × 100%
            }}>
              {products.map(({ id, icon }) => (
                <div
                  key={id}
                  style={{
                    flex: `0 0 calc(100% / ${products.length})`,
                    height: '100%',
                    background: t.glass,
                    borderRadius: '32px',
                    backdropFilter: `blur(${t.blur})`,
                    WebkitBackdropFilter: `blur(${t.blur})`,
                    border: `1px solid rgba(255,255,255,0.4)`,
                    boxShadow: `0 32px 80px ${t.accent}25, inset 0 1px 0 rgba(255,255,255,0.5)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '140px',
                    cursor: 'pointer',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.05)';
                    e.currentTarget.style.boxShadow = `0 40px 100px ${t.accent}35`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = `0 32px 80px ${t.accent}25, inset 0 1px 0 rgba(255,255,255,0.5)`;
                  }}
                >
                  {icon}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* CSS ANIMATIONS */}
      <style jsx>{`
        @keyframes slideInLeft { to { opacity: 1; transform: translateX(0); } }
        @keyframes slideInRight { to { opacity: 1; transform: translateX(0); } }
        @keyframes fadeUp { to { opacity: 1; transform: translateY(0); } }
        @keyframes slideDown { to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeInUp {
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-25px) rotate(180deg); }
        }
      `}</style>
    </div>
  );
}

export default App;
