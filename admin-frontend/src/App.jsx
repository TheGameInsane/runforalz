
import { useState } from "react"
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import LoginPage from "./pages/LoginPage.jsx"
import DashboardPage from "./pages/DashboardPage.jsx"
import QRScanner from "./components/QRScanner.jsx"
import ProtectedRoute from "./components/ProtectedRoute.jsx"

const AUTH_KEY = "admin-authenticated"

function isAuthenticated() {
  return localStorage.getItem(AUTH_KEY) === "true"
}

function App() {
  const [authenticated, setAuthenticated] = useState(isAuthenticated())

  const handleLogin = () => {
    localStorage.setItem(AUTH_KEY, "true")
    setAuthenticated(true)
  }

  const handleLogout = () => {
    localStorage.removeItem(AUTH_KEY)
    setAuthenticated(false)
  }

  return (
    <Router>
      <div className="app-shell">
        <Routes>
          <Route path="/" element={<Navigate to={authenticated ? "/dashboard" : "/login"} replace />} />
          <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
          <Route element={<ProtectedRoute authenticated={authenticated} />}>
            <Route path="/dashboard" element={<DashboardPage onLogout={handleLogout} />} />
            <Route path="/scanner" element={<QRScanner onLogout={handleLogout} />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
