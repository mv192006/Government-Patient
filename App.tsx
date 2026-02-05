
import React, { useState, useEffect, createContext, useContext } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { User, UserRole } from './types';
import Login from './pages/Login';
import PatientDashboard from './pages/PatientDashboard';
import PatientAppointments from './pages/PatientAppointments';
import MyRecords from './pages/MyRecords';
import AlertsPage from './pages/AlertsPage';
import Layout from './components/Layout';

interface AuthContextType {
  user: User | null;
  login: (name: string, email: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('shms_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = (name: string, email: string) => {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      role: UserRole.PATIENT,
      location: 'Jule Solapur',
    };
    setUser(newUser);
    localStorage.setItem('shms_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('shms_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route path="/patient/*" element={
            <ProtectedRoute>
              <Layout>
                <Routes>
                  <Route path="/" element={<PatientDashboard />} />
                  <Route path="/appointments" element={<PatientAppointments />} />
                  <Route path="/records" element={<MyRecords />} />
                  <Route path="/alerts" element={<AlertsPage />} />
                </Routes>
              </Layout>
            </ProtectedRoute>
          } />

          <Route path="/" element={<Navigate to="/patient" replace />} />
          <Route path="*" element={<Navigate to="/patient" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
