import { useState } from 'react';
import LandingPage from './pages/LandingPage';
import ContractorLogin from './pages/ContractorLogin';
import ContractorRegister from './pages/ContractorRegister';

function App() {
  const [page, setPage] = useState('landing');

  switch (page) {
    case 'contractor-login':
      return (
        <ContractorLogin
          onBack={() => setPage('landing')}
          onForgotPassword={() => {}}
        />
      );

    case 'contractor-register':
      return (
        <ContractorRegister
          onBack={() => setPage('landing')}
        />
      );

    default:
      return (
        <LandingPage
          onContractorLogin={() => setPage('contractor-login')}
          onCreateContractor={() => setPage('contractor-register')}
        />
      );
  }
}

export default App;
