export function App() {
  return (
    <div style={{
      minHeight: '150vh',
      background: 'linear-gradient(135deg, #fef3f2 0%, #fde8e3 50%, #fee2e2 100%)',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      overflow: 'hidden',
      position: 'relative'
    }}>
      {/* Background Pattern */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `
          radial-gradient(circle at 20% 80%, rgba(255,107,107,0.1) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(255,171,107,0.1) 0%, transparent 50%),
          radial-gradient(circle at 40% 40%, rgba(255,195,107,0.1) 0%, transparent 50%)
        `
      }}></div>

      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        background: 'rgba(255,255,255,0.95)',
        backdropFilter: 'blur(20px)',
        padding: '20px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 100,
        boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
      }}>
        <h2 style={{margin: 0, fontSize: '28px', fontWeight: '700', color: '#9f1239'}}>
          OneFin Store
        </h2>
        <div style={{display: 'flex', gap: '20px'}}>
          <a href="#" style={{color: '#be123c', fontWeight: '500', textDecoration: 'none'}}>Shop</a>
          <a href="#" style={{color: '#be123c', fontWeight: '500', textDecoration: 'none'}}>About</a>
          <a href="#" style={{color: '#be123c', fontWeight: '500', textDecoration: 'none'}}>Contact</a>
        </div>
      </nav>

      <main style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '120px 40px 60px',
        gap: '80px',
        minHeight: '100vh'
      }}>
        {/* Left Content */}
        <div style={{flex: 1, maxWidth: '600px'}}>
          <h1 style={{
            fontSize: '96px',
            lineHeight: '1',
            fontWeight: '900',
            color: '#9f1239',
            margin: '0 0 32px 0',
            letterSpacing: '-0.02em'
          }}>
            OneFin
          </h1>
          <p style={{
            fontSize: '28px',
            color: '#92400e',
            lineHeight: '1.5',
            margin: '0 0 48px 0',
            fontWeight: '400'
          }}>
            Dynamic pricing stories
          </p>
          <button style={{
            background: 'linear-gradient(135deg, #ef4444, #dc2626)',
            color: 'white',
            border: 'none',
            padding: '20px 40px',
            fontSize: '20px',
            fontWeight: '700',
            borderRadius: '50px',
            cursor: 'pointer',
            boxShadow: '0 20px 40px rgba(239,68,68,0.3)',
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => {
            e.target.style.transform = 'translateY(-4px)';
            e.target.style.boxShadow = '0 25px 50px rgba(239,68,68,0.4)';
          }}
          onMouseOut={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 20px 40px rgba(239,68,68,0.3)';
          }}>
            Shop Collection
          </button>
        </div>

        {/* Right Product Image */}
        <div style={{
          flex: 1,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <div style={{
            width: '500px',
            height: '500px',
            background: 'linear-gradient(135deg, #fef3f2 0%, #fde8e3 100%)',
            borderRadius: '40%',
            position: 'relative',
            boxShadow: '0 40px 80px rgba(0,0,0,0.15)',
            border: '8px solid white'
          }}>
            <div style={{
              position: 'absolute',
              top: '20%',
              right: '10%',
              width: '120px',
              height: '120px',
              background: 'linear-gradient(135deg, #f97316, #ea580c)',
              borderRadius: '50%',
              boxShadow: '0 20px 40px rgba(249,115,22,0.3)'
            }}></div>
            <div style={{
              position: 'absolute',
              bottom: '15%',
              left: '15%',
              width: '200px',
              height: '80px',
              background: 'linear-gradient(135deg, #ec4899, #db2777)',
              borderRadius: '40px 40px 20px 20px',
              boxShadow: '0 20px 40px rgba(236,72,153,0.3)'
            }}></div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
