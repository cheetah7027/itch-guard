import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TopNav from './components/TopNav';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import ProblemPage from './pages/ProblemPage';
import './index.css';

function App() {
  return (
    <Router>
      <TopNav />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/top-problems" element={<Dashboard />} />
        <Route path="/problem/:id" element={<ProblemPage />} />
      </Routes>
    </Router>
  );
}

export default App;
