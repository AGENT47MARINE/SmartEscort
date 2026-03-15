import React, { useState } from 'react';
import VVIPDashboard from './components/VVIPDashboard';
import RoutePlanning from './views/RoutePlanning';
import InterDeptComms from './views/InterDeptComms';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'route-planning':
        return <RoutePlanning navigate={(view) => setCurrentView(view)} />;
      case 'comms':
        return <InterDeptComms navigate={(view) => setCurrentView(view)} />;
      default:
        return <VVIPDashboard navigate={(view) => setCurrentView(view)} />;
    }
  };

  return (
    <div className="App">
      {renderView()}
    </div>
  );
}

export default App;

