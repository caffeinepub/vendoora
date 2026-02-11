import { useState } from 'react';
import VendooraLandingPage from './pages/VendooraLandingPage';
import VendorCommandCenterPage from './pages/VendorCommandCenterPage';

function App() {
  const [isVendorMode, setIsVendorMode] = useState(false);

  return (
    <div className={isVendorMode ? 'dark' : ''}>
      {isVendorMode ? (
        <VendorCommandCenterPage onBackToUser={() => setIsVendorMode(false)} />
      ) : (
        <VendooraLandingPage onSwitchToVendor={() => setIsVendorMode(true)} />
      )}
    </div>
  );
}

export default App;
