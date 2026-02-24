import { Routes, Route, Navigate } from 'react-router-dom';
import { useRole } from './context/RoleContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';

import Shop from './pages/Shop';
import AdminDashboard from './pages/AdminDashboard';
import ArtisanDashboard from './pages/ArtisanDashboard';
import ConsultantDashboard from './pages/ConsultantDashboard';
import Login from './pages/Login';

// Placeholder Pages
const ArtisansList = () => <div className="section container text-center"><h2 className="text-2xl mt-xl">Our Artisans</h2><p className="text-muted">Coming Soon</p></div>;
const Heritage = () => <div className="section container text-center"><h2 className="text-2xl mt-xl">Heritage Stories</h2><p className="text-muted">Coming Soon</p></div>;

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isLoggedIn, currentRole } = useRole();

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(currentRole)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

function App() {
  const { isLoggedIn, currentRole, ROLES } = useRole();

  return (
    <div className="app-container flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Routes>
          {/* Guest routing logic per user request: redirect all to login if not authenticated */}
          <Route path="/login" element={
            isLoggedIn ? <Navigate to="/" replace /> : <Login />
          } />

          <Route path="/" element={
            <ProtectedRoute>
              {currentRole === ROLES.ADMIN ? <Navigate to="/admin" replace /> :
                currentRole === ROLES.ARTISAN ? <Navigate to="/artisan" replace /> :
                  currentRole === ROLES.CONSULTANT ? <Navigate to="/consultant" replace /> :
                    <Home />}
            </ProtectedRoute>
          } />

          {/* Protected General Pages */}
          <Route path="/shop" element={<ProtectedRoute><Shop /></ProtectedRoute>} />
          <Route path="/artisans" element={<ProtectedRoute><ArtisansList /></ProtectedRoute>} />
          <Route path="/heritage" element={<ProtectedRoute><Heritage /></ProtectedRoute>} />

          {/* Role-Specific Dashboards */}
          <Route path="/admin" element={
            <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
              <AdminDashboard />
            </ProtectedRoute>
          } />
          <Route path="/artisan" element={
            <ProtectedRoute allowedRoles={[ROLES.ARTISAN]}>
              <ArtisanDashboard />
            </ProtectedRoute>
          } />
          <Route path="/consultant" element={
            <ProtectedRoute allowedRoles={[ROLES.CONSULTANT]}>
              <ConsultantDashboard />
            </ProtectedRoute>
          } />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
