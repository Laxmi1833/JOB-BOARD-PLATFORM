import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import AuthPage from './pages/AuthPage';
import JobSearchPage from './pages/JobSearchPage';
import ATSCheckerPage from './pages/ATSCheckerPage';
import RoadmapPage from './pages/RoadmapPage';
import ReferralPage from './pages/ReferralPage';
import NotFound from './pages/NotFound';
import { LoadingScreen } from './components/layout/WowFactors';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<LandingPage />} />
          <Route path="login" element={<AuthPage isLogin={true} />} />
          <Route path="signup" element={<AuthPage isLogin={false} />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="jobs" element={<JobSearchPage />} />
          <Route path="ats-checker" element={<ATSCheckerPage />} />
          <Route path="roadmap" element={<RoadmapPage />} />
          <Route path="referrals" element={<ReferralPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
