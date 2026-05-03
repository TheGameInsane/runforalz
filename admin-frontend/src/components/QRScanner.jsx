import { useEffect, useRef, useState, useCallback } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useMutation } from "@apollo/client/react"
import { ADMIN_LOGOUT } from "../graphql/admin.js"

export default function QRScanner({ onLogout }) {
  const navigate = useNavigate()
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
  const videoRef = useRef(null)
  const [status, setStatus] = useState("Waiting for camera permissions...")
  const [scannedData, setScannedData] = useState("")
  const [error, setError] = useState("")

  useEffect(() => {
    let stream = null
    let active = true

    const stopCamera = () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop())
      }
    }

    const scanFrame = async () => {
      if (!active) return
      if (!videoRef.current || videoRef.current.readyState !== 4) {
        requestAnimationFrame(scanFrame)
        return
      }

      if (!window.BarcodeDetector) {
        setError("This browser does not support QR scanning. Use Chrome, Edge, or another Chromium-based browser.")
        setStatus("")
        return
      }

      try {
        const detector = new window.BarcodeDetector({ formats: ["qr_code"] })
        const barcodes = await detector.detect(videoRef.current)
        if (barcodes.length > 0) {
          setScannedData(barcodes[0].rawValue)
          setStatus("QR code scanned successfully.")
          return
        }
      } catch (scannerError) {
        console.error(scannerError)
      }

      requestAnimationFrame(scanFrame)
    }

    const startScanner = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setError("Camera access is unavailable on this device.")
        setStatus("")
        return
      }

      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } })
        if (videoRef.current) {
          videoRef.current.srcObject = stream
          await videoRef.current.play()
        }
        setStatus("Point the camera at a participant QR code.")
        requestAnimationFrame(scanFrame)
      } catch (cameraError) {
        setError("Unable to access camera. Allow camera permission and refresh.")
        setStatus("")
      }
    }

    startScanner()

    return () => {
      active = false
      stopCamera()
    }
  }, [])

  return (
    <div className="card scanner-card">
      <header className="page-header">
        <div>
          <p className="eyebrow">QR Scanner</p>
          <h1 className="page-title">Scan participant profile codes</h1>
          <p className="page-copy">Hold the participant QR code in front of the camera to verify their profile.</p>
        </div>
        <div className="scanner-actions">
          <Link to="/dashboard" className="ghost-button">
            Back
          </Link>
          <button className="ghost-button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <div className="scanner-frame">
        <video ref={videoRef} className="scanner-video" muted playsInline />
        <div className="scanner-overlay">
          <div className="scanner-target" />
        </div>
      </div>

      <div className="scanner-status">
        {status && <p>{status}</p>}
        {error && <div className="alert alert-error">{error}</div>}
        {scannedData && (
          <div className="scan-result">
            <span>Scanned value:</span>
            <pre>{scannedData}</pre>
          </div>
        )}
      </div>
    </div>
  )
}
