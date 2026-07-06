import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './layouts/AppLayout.jsx';
import Loader from './components/common/Loader.jsx';

const Dashboard = lazy(() => import('./pages/Dashboard.jsx'));
const Earth = lazy(() => import('./pages/Earth.jsx'));
const Weather = lazy(() => import('./pages/Weather.jsx'));
const Operations = lazy(() => import('./pages/Operations.jsx'));
const Analytics = lazy(() => import('./pages/Analytics.jsx'));
const Settings = lazy(() => import('./pages/Settings.jsx'));

export default function App() {
  return (
    <Suspense fallback={<Loader label="Synchronizing mission interface" />}>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/earth" element={<Earth />} />
          <Route path="/weather" element={<Weather />} />
          <Route path="/flights" element={<Operations type="flights" />} />
          <Route path="/satellites" element={<Operations type="satellites" />} />
          <Route path="/earthquakes" element={<Operations type="earthquakes" />} />
          <Route path="/wildfires" element={<Operations type="wildfires" />} />
          <Route path="/climate" element={<Analytics mode="climate" />} />
          <Route path="/analytics" element={<Analytics mode="global" />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/support" element={<Settings section="support" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
