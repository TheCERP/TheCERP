function ContractorLogin() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#d9d9d9',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Arial, sans-serif',
        padding: '20px',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '380px',
          background: '#ececec',
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
        }}
      >
        <div
          style={{
            background: '#5b6475',
            color: 'white',
            padding: '30px',
            textAlign: 'center',
          }}
        >
          <h2 style={{ margin: 0 }}>Contractor Login</h2>
          <p style={{ marginTop: '8px', color: '#e5e7eb' }}>
            Login with Username, Email or Mobile
          </p>
        </div>

        <div style={{ padding: '25px' }}>
          <input
            type="text"
            placeholder="Username / Email / Mobile"
            style={{
              width: '100%',
              padding: '14px',
              marginBottom: '15px',
              borderRadius: '10px',
              border: '1px solid #9ca3af',
              fontSize: '16px',
              boxSizing: 'border-box',
            }}
          />

          <input
            type="password"
            placeholder="Password"
            style={{
              width: '100%',
              padding: '14px',
              marginBottom: '10px',
              borderRadius: '10px',
              border: '1px solid #9ca3af',
              fontSize: '16px',
              boxSizing: 'border-box',
            }}
          />

          <div style={{ textAlign: 'right', marginBottom: '20px' }}>
            <a
              href="#"
              style={{
                color: '#f97316',
                textDecoration: 'none',
                fontSize: '14px',
                fontWeight: '600',
              }}
            >
              Forgot Password?
            </a>
          </div>

          <button
            style={{
              width: '100%',
              padding: '15px',
              background: '#f97316',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              fontSize: '18px',
              fontWeight: 'bold',
              cursor: 'pointer',
              marginBottom: '15px',
            }}
          >
            Login
          </button>

          <button
            style={{
              width: '100%',
              padding: '15px',
              background: 'white',
              color: '#374151',
              border: '2px solid #9ca3af',
              borderRadius: '12px',
              fontSize: '17px',
              cursor: 'pointer',
            }}
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
}

export default ContractorLogin;

