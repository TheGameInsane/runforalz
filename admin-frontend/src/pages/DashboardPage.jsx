import { useCallback } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useQuery, useMutation } from "@apollo/client/react"
import { ADMIN_DASHBOARD, ADMIN_LOGOUT } from "../graphql/admin.js"

export default function DashboardPage({ onLogout }) {
  const navigate = useNavigate()
  const { loading, error, data, refetch } = useQuery(ADMIN_DASHBOARD, {
    fetchPolicy: "network-only",
    onError: () => {
      // do nothing here; render error text below
    },
  })

  const [adminLogout] = useMutation(ADMIN_LOGOUT)

  const handleLogout = useCallback(async () => {
    try {
      await adminLogout()
    } catch (logoutError) {
      console.error(logoutError)
    }
    onLogout()
    navigate("/login")
  }, [adminLogout, navigate, onLogout])

  const dashboard = data?.adminDashboard

  return (
    <div className="card dashboard-card">
      <header className="page-header">
        <div>
          <p className="eyebrow">Admin dashboard</p>
          <h1 className="page-title">Event Control Panel</h1>
          <p className="page-copy">Monitor participants and scan profile QR codes from this console.</p>
        </div>
        <button className="ghost-button" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <div className="grid cards-grid">
        <div className="metric-card">
          <span className="metric-label">Participants</span>
          <strong className="metric-value">
            {loading ? "..." : dashboard?.totalUsers ?? "—"}
          </strong>
          <p className="metric-copy">Active event users registered so far.</p>
        </div>
        <div className="metric-card">
          <span className="metric-label">Check-ins</span>
          <strong className="metric-value">34</strong>
          <p className="metric-copy">QR scans completed today.</p>
        </div>
        <div className="metric-card">
          <span className="metric-label">Pending reviews</span>
          <strong className="metric-value">
            {loading ? "..." : dashboard?.pendingVerifications ?? "—"}
          </strong>
          <p className="metric-copy">Participants still awaiting verification.</p>
        </div>
      </div>

      {error && (
        <div className="alert alert-error">
          Unable to load admin dashboard: {error.message}
        </div>
      )}

      <section className="action-panel">
        <h2 className="section-title">Quick actions</h2>
        <p className="section-copy">Use the QR scanner to verify a participant’s profile code.</p>
        <div className="action-row">
          <Link to="/scanner" className="primary-button">
            Open QR scanner
          </Link>
          <button className="ghost-button" onClick={() => refetch()}>
            Refresh stats
          </button>
        </div>
      </section>
    </div>
  )
}
