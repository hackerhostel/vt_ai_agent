import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Bookings from './pages/Bookings';
import TextAgent from './pages/TextAgent';
import VoiceAgent from './pages/VoiceAgent';
import Admin from './pages/Admin';
import { JobsProvider } from './contexts/JobsContext';
import { CompanyProvider } from './contexts/CompanyContext';

const App: React.FC = () => {
  return (
    <CompanyProvider>
      <JobsProvider>
        <HashRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/bookings" element={<Bookings />} />
              <Route path="/text-agent" element={<TextAgent />} />
              <Route path="/voice-agent" element={<VoiceAgent />} />
              <Route path="/admin" element={<Admin />} />
            </Routes>
          </Layout>
        </HashRouter>
      </JobsProvider>
    </CompanyProvider>
  );
};

export default App;