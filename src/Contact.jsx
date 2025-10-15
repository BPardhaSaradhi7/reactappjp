import { useState } from 'react';

function Contact() {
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
      <h2>Contact</h2>
      <p>Contact page for queries. Add your info or a message form here.</p>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginTop: '20px' }}>
        {['Email', 'Call', 'Visit'].map((btn) => (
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

export default Contact;
