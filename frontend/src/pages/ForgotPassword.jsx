function ForgotPassword({ onBack }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#d9d9d9',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 420,
          background: '#ececec',
          borderRadius: 20,
          overflow: 'hidden',
          boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
        }}
      >
        <div
          style={{
            background: '#5f687a',
            color: 'white',
            padding: '28px 24px',
            textAlign: 'center',
          }}
        >
          <h2 style={{ margin: 0, fontSize: 32 }}>Forgot Password</h2>
          <p style={{ marginTop: 8, opacity: 0.9 }}>
            Reset your contractor password
          </p>
        </div>

        <div style={{ padding: 24 }}>
          <input
            placeholder="Username or Mobile Number"
            style={{
              width: '100%',
              padding: 16,
              borderRadius: 14,
              border: '1px solid #cfcfcf',
              marginBottom: 16,
              background: '#3f3f3f',
              color: 'white',
              fontSize: 16,
            }}
          />

          <button
            style={{
              width: '100%',
              padding: 16,
              borderRadius: 14,
              border: 'none',
              background: '#f97316',
              color: 'white',
              fontSize: 18,
              fontWeight: 'bold',
              marginBottom: 16,
            }}
          >
            Send OTP
          </button>

          <button
            onClick={onBack}
            style={{
              width: '100%',
              padding: 16,
              borderRadius: 14,
              border: '1px solid #b8b8b8',
              background: '#f5f5f5',
              color: '#555',
              fontSize: 18,
            }}
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;

