import { useState } from 'react';

export default function App() {
  const [screen, setScreen] = useState('home');

  const container = {
    minHeight: '100vh',
    background: '#d6d6d6',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: 'Arial, sans-serif',
    padding: '20px',
  };

  const card = {
    width: '100%',
    maxWidth: '380px',
    background: '#ececec',
    borderRadius: '22px',
    overflow: 'hidden',
    boxShadow: '0 15px 40px rgba(0,0,0,0.15)',
  };

  const header = {
    background: '#596273',
    color: '#fff',
    padding: '28px',
    textAlign: 'center',
  };

  const body = {
    padding: '26px',
  };

  const input = {
    width: '100%',
    padding: '14px',
    borderRadius: '10px',
    border: '1px solid #c9c9c9',
    marginBottom: '16px',
    fontSize: '15px',
    boxSizing: 'border-box',
  };

  const orangeBtn = {
    width: '100%',
    padding: '15px',
    background: '#f97316',
    color: '#fff',
    border: 'none',
    borderRadius: '12px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginBottom: '12px',
  };

  const darkBtn = {
    width: '100%',
    padding: '15px',
    background: '#4b5563',
    color: '#fff',
    border: 'none',
    borderRadius: '12px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginBottom: '12px',
  };

  const outlineBtn = {
    width: '100%',
    padding: '14px',
    background: '#fff',
    color: '#4b5563',
    border: '2px solid #9ca3af',
    borderRadius: '12px',
    fontSize: '15px',
    cursor: 'pointer',
  };

  if (screen === 'home') {
    return (
      <div style={container}>
        <div style={card}>
          <div style={header}>
            <h1 style={{ margin: 0, fontSize: '40px' }}>TheCERP</h1>
            <p style={{ marginTop: '10px', opacity: 0.9 }}>
              Construction ERP Platform
            </p>
          </div>

          <div style={body}>
            <button style={orangeBtn}>Contractor Login</button>

            <button style={darkBtn}>Project Login</button>

            <hr style={{ margin: '25px 0' }} />

            <p
              style={{
                textAlign: 'center',
                color: '#666',
                marginBottom: '15px',
              }}
            >
              New Contractor?
            </p>

            <button style={outlineBtn} onClick={() => setScreen('register')}>
              Create Contractor Account
            </button>

            <p
              style={{
                textAlign: 'center',
                color: '#888',
                fontSize: '13px',
                marginTop: '22px',
              }}
            >
              Secure OTP Verified Access
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (screen === 'register') {
    return (
      <div style={container}>
        <div style={card}>
          <div style={header}>
            <h2 style={{ margin: 0 }}>Create Contractor Account</h2>
            <p style={{ marginTop: '8px', opacity: 0.9 }}>
              Register your company
            </p>
          </div>

          <div style={body}>
            <input
              style={input}
              placeholder='Contractor / Company Name'
            />

            <input style={input} placeholder='Mobile Number' />

            <input style={input} placeholder='Email Address' />

            <button
              style={orangeBtn}
              onClick={() => setScreen('otp')}
            >
              Send OTP
            </button>

            <button
              style={outlineBtn}
              onClick={() => setScreen('home')}
            >
              Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={container}>
      <div style={card}>
        <div style={header}>
          <h2 style={{ margin: 0 }}>OTP Verification</h2>
          <p style={{ marginTop: '8px', opacity: 0.9 }}>
            Verify mobile and email
          </p>
        </div>

        <div style={body}>
          <input style={input} placeholder='Mobile OTP (6 digits)' />

          <input style={input} placeholder='Email OTP (6 digits)' />

          <button style={orangeBtn}>Verify & Create Account</button>

          <button
            style={outlineBtn}
            onClick={() => setScreen('register')}
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
}

