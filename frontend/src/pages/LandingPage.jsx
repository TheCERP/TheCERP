export default function LandingPage({
  onContractorLogin,
  onCreateContractor,
}) {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#d9d9d9',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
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
            background: '#6b7388',
            color: 'white',
            textAlign: 'center',
            padding: '32px 20px',
          }}
        >
          <h1 style={{ margin: 0, fontSize: 42 }}>TheCERP</h1>
          <p style={{ margin: '8px 0 0', fontSize: 18 }}>
            Construction ERP Platform
          </p>
        </div>

        <div style={{ padding: 28 }}>
          <button
            onClick={onContractorLogin}
            style={{
              width: '100%',
              padding: 16,
              background: '#f97316',
              color: 'white',
              border: 'none',
              borderRadius: 12,
              fontSize: 20,
              fontWeight: 'bold',
              cursor: 'pointer',
              marginBottom: 16,
            }}
          >
            Contractor Login
          </button>

          <button
            style={{
              width: '100%',
              padding: 16,
              background: '#6b7388',
              color: 'white',
              border: 'none',
              borderRadius: 12,
              fontSize: 20,
              fontWeight: 'bold',
              cursor: 'pointer',
            }}
          >
            Project Login
          </button>

          <hr style={{ margin: '28px 0', borderColor: '#d1d5db' }} />

          <p
            style={{
              textAlign: 'center',
              color: '#666',
              fontSize: 16,
              marginBottom: 14,
            }}
          >
            New Contractor?
          </p>

          <button
            onClick={onCreateContractor}
            style={{
              width: '100%',
              padding: 16,
              background: 'transparent',
              color: '#444',
              border: '2px solid #a0a4ab',
              borderRadius: 12,
              fontSize: 18,
              fontWeight: 'bold',
              cursor: 'pointer',
            }}
          >
            Create Contractor Account
          </button>

          <p
            style={{
              textAlign: 'center',
              color: '#888',
              marginTop: 24,
              fontSize: 14,
            }}
          >
            Secure OTP Verified Access
          </p>
        </div>
      </div>
    </div>
  );
}

