import { useState } from 'react';

function About() {
  const [activeBtn, setActiveBtn] = useState(null);

  return (
    <div style={{
      padding: '40px',
      textAlign: 'center',
      color: '#fff',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#5563DE',
      borderRadius: '10px',
      maxWidth: '600px',
      margin: '0 auto',
    }}>
      <h2>About</h2>
      <p>This is the About page. Here you can describe your app or yourself.</p>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginTop: '20px' }}>
        {['Team', 'Mission', 'History'].map((btn) => (
          <button
            key={btn}
            style={{
              padding: '10px 20px',
              backgroundColor: activeBtn === btn ? '#1520A6' : '#3348FF',
              border: 'none',
              borderRadius: '6px',
              color: '#fff',
              cursor: 'pointer',
              transition: 'background 0.3s',
              fontSize: '1rem',
            }}
            onClick={() => setActiveBtn(btn)}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}

export default About;
