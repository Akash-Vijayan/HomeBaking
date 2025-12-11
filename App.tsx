
import React, { useState, useEffect } from 'react';
import ClientApp from './client/ClientApp';
import AdminApp from './admin/AdminApp';

const App: React.FC = () => {
  // We use the URL hash to simulate routing separation in this environment
  const [route, setRoute] = useState(window.location.hash);

  useEffect(() => {
    const handleHashChange = () => setRoute(window.location.hash);
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // ROUTING LOGIC
  // If hash starts with #/admin, render the Admin App
  // Otherwise render the Client App
  if (route.startsWith('#/admin')) {
    return <AdminApp />;
  }

  return <ClientApp />;
};

export default App;
