import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import Layout from './components/layout';
import Challenges from './pages/challenges';
import Dashboard from './pages/dashboard';
import Deals from './pages/deals';
import Leaderboards from './pages/leaderboards';
import Login from './pages/login';
import Rewards from './pages/rewards';
import Signup from './pages/signup';
import Tiers from './pages/tiers';
import Training from './pages/training';

import Private from './components/routing/private';
import RequireRole from './components/routing/required-role';
import Forbidden from './pages/forbidden';

import AdminChallenges from './pages/admin/admin-challenges';
import GamificationCreator from './pages/admin/gamification-creator';
import LeaderboardsAll from './pages/admin/leaderboards-all';

import { getAuth } from './auth';

export default function App() {
  const { token, role } = getAuth();
  const loggedIn = !!token;

  return (
    <BrowserRouter>
      <Layout loggedIn={loggedIn} role={role}>
        <Routes>
          {/* Public */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Partner routes (default app) */}
          <Route path="/" element={<Private><Dashboard /></Private>} />
          <Route path="/deals" element={<Private><Deals /></Private>} />
          <Route path="/training" element={<Private><Training /></Private>} />
          <Route path="/challenges" element={<Private><Challenges /></Private>} />
          <Route path="/rewards" element={<Private><Rewards /></Private>} />
          <Route path="/leaderboards" element={<Private><Leaderboards /></Private>} />
          <Route path="/tiers" element={<Private><Tiers /></Private>} />

          {/* Admin-only routes */}
          <Route
            path="/admin/challenge-creator"
            element={
              <Private>
                <RequireRole allow={['Admin']}>
                  <AdminChallenges />
                </RequireRole>
              </Private>
            }
          />
          <Route
            path="/admin/gamification-creator"
            element={
              <Private>
                <RequireRole allow={['Admin']}>
                  <GamificationCreator />
                </RequireRole>
              </Private>
            }
          />
          <Route
            path="/admin/leaderboards"
            element={
              <Private>
                <RequireRole allow={['Admin']}>
                  <LeaderboardsAll />
                </RequireRole>
              </Private>
            }
          />

          {/* Fallbacks */}
          <Route path="/403" element={<Forbidden />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
