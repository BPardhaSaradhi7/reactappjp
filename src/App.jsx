import { useState } from 'react'
import Home from './Home.jsx'
import About from './About.jsx'
import Contact from './Contact.jsx'

function App() {
  const [activePage, setActivePage] = useState('Home')

  let RenderComponent
  if (activePage === 'Home') RenderComponent = Home
  else if (activePage === 'About') RenderComponent = About
  else if (activePage === 'Contact') RenderComponent = Contact

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #e5e9087d, #6aed7cff)',
      color: '#000000e9',
      fontFamily: 'Arial, sans-serif',
      paddingBottom: '60px', // room for footer
      position: 'relative'
    }}>
      <header style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '10px' }}>Welcome to the Home Page</h1>
        <h2 style={{ fontWeight: 'normal' }}>This is the main page</h2>
      </header>

      <nav style={{ display: 'flex', gap: '20px', marginBottom: '40px' }}>
        {['Home', 'About', 'Contact'].map(page => (
          <button
            key={page}
            style={{
              padding: '12px 25px',
              backgroundColor: activePage === page ? '#02030cff' : '#3348FF',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '1rem',
              transition: 'background 0.3s'
            }}
            onClick={() => setActivePage(page)}
          >
            {page}
          </button>
        ))}
      </nav>

      <main style={{ width: '100%', maxWidth: '700px' }}>
        <RenderComponent />
      </main>

      <footer style={{
        position: 'absolute',
        bottom: '20px',
        fontSize: '0.9rem',
        color: '#eee',
        textAlign: 'center',
        width: '100%'
      }}>
        © 2025 My Showcase App
      </footer>
    </div>
  )
}

export default App
