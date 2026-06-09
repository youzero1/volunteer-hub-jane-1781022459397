import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LandingPage from '@/pages/LandingPage';
import RegisterPage from '@/pages/RegisterPage';
import LoginPage from '@/pages/LoginPage';
import DashboardPage from '@/pages/DashboardPage';
import NotFoundPage from '@/pages/NotFoundPage';

export default function App() {
  const { authState, login, register, logout } = useAuth();

  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Navbar authState={authState} onLogout={logout} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route
              path="/register"
              element={
                authState.isLoggedIn ? (
                  <Navigate to="/dashboard" replace />
                ) : (
                  <RegisterPage onRegister={register} />
                )
              }
            />
            <Route
              path="/login"
              element={
                authState.isLoggedIn ? (
                  <Navigate to="/dashboard" replace />
                ) : (
                  <LoginPage onLogin={login} />
                )
              }
            />
            <Route path="/dashboard" element={<DashboardPage authState={authState} />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
