function ContractorRegister({ onBack }) {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#d9d9d9',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '20px'
    }}>

      <div style={{
        width: '100%',
        maxWidth: '420px',
        background: '#ececec',
        borderRadius: '20px',
        overflow: 'hidden',
        boxShadow: '0 10px 30px rgba(0,0,0,0.15)'
      }}>

        <div style={{
          background: '#5b6578',
          color: 'white',
          padding: '28px',
          textAlign: 'center'
        }}>
          <h2 style={{margin:0,fontSize:'30px'}}>Contractor Registration</h2>
          <p style={{marginTop:'8px'}}>Create your contractor account</p>
        </div>

        <div style={{padding:'24px'}}>

          <input placeholder="Contractor / Company Name" style={inputStyle} />
          <input placeholder="Username" style={inputStyle} />
          <input placeholder="Mobile Number" style={inputStyle} />
          <input placeholder="Email Address" style={inputStyle} />
          <input type="password" placeholder="Password" style={inputStyle} />
          <input type="password" placeholder="Confirm Password" style={inputStyle} />

          <button style={orangeButton}>Send OTP</button>

          <button onClick={onBack} style={outlineButton}>
            Back
          </button>

        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '14px',
  marginBottom: '16px',
  borderRadius: '10px',
  border: '1px solid #c7c7c7',
  fontSize: '16px',
  boxSizing: 'border-box'
};

const orangeButton = {
  width: '100%',
  padding: '14px',
  background: '#f97316',
  color: 'white',
  border: 'none',
  borderRadius: '10px',
  fontSize: '16px',
  fontWeight: '600',
  marginBottom: '16px'
};

const outlineButton = {
  width: '100%',
  padding: '14px',
  background: 'transparent',
  color: '#5b6578',
  border: '2px solid #a0a4ab',
  borderRadius: '10px',
  fontSize: '16px'
};

export default ContractorRegister;

