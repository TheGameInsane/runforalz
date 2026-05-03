import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useMutation } from "@apollo/client/react"
import { ADMIN_LOGIN } from "../graphql/admin.js"

export default function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const navigate = useNavigate()
  const [adminLogin, { loading }] = useMutation(ADMIN_LOGIN)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError("")

    try {

        console.log(username, password)
      const response = await adminLogin({
        variables: { email: username.trim(), password: password },
      })
      const result = response.data?.adminLogin
      if (result?.success) {
        onLogin()
        navigate("/dashboard")
      } else {
        setError(result?.message || "Invalid admin credentials.")
      }
    } catch (submissionError) {
      setError("Unable to connect to admin API. Please try again.")
      console.error(submissionError)
    }
  }

  return (
    <div className="card login-card">
      <h1 className="page-title">Admin Login</h1>
      <p className="page-copy">Enter your admin credentials to access the event dashboard.</p>
      <form className="form-stack" onSubmit={handleSubmit}>
        <label>
          Username
          <input
            type="text"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder="admin"
            autoFocus
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="admin123"
          />
        </label>

        {error && <div className="alert alert-error">{error}</div>}

        <button type="submit" className="primary-button" disabled={loading}>
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>

      <div className="note-box">
        <strong>Temporary admin login:</strong> admin / admin123
      </div>
    </div>
  )
}
