import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DashboardPage from './pages/DashboardPage';
import FakeDataGenerator from './pages/FakeDataGenerator';
import AttackerView from './pages/AttackerView';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/forge" element={<FakeDataGenerator />} />
        <Route path="/attacker" element={<AttackerView />} />
      </Routes>
    </Router>
  );
}

export default App;
