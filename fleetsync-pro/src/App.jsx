// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { VehicleProvider } from './contexts/VehicleContext';
import { ThemeProvider } from './contexts/ThemeContext'; // <-- Import
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import ManagerDashboard from './pages/ManagerDashboard';
import DriverDashboard from './pages/DriverDashboard';
import ReportsDashboard from './pages/ReportsDashboard'; // Make sure this is imported

function App() {
  return (
    <AuthProvider>
      <VehicleProvider>
        <ThemeProvider> {/* <-- Wrap with ThemeProvider */}
          <Router>
            <div className="App">
              <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/manager" element={<ManagerDashboard />} />
                <Route path="/driver" element={<DriverDashboard />} />
                <Route path="/reports" element={<ReportsDashboard />} />
              </Routes>
            </div>
          </Router>
        </ThemeProvider> {/* <-- Close ThemeProvider */}
      </VehicleProvider>
    </AuthProvider>
  );
}

export default App;