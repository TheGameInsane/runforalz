import { useEffect, useRef, useState, useCallback } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useMutation } from "@apollo/client/react"
import { ADMIN_LOGOUT } from "../graphql/admin.js"
import QrScanner from "qr-scanner"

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
  const canvasRef = useRef(null)
  const streamRef = useRef(null)

  const [status, setStatus] = useState("Waiting for camera permissions...")
  const [scannedData, setScannedData] = useState("")
  const [error, setError] = useState("")
  const [capturedImage, setCapturedImage] = useState(null)
  const [processing, setProcessing] = useState(false)
  const [cameraReady, setCameraReady] = useState(false)

  // Start the camera (preview only, no auto-scanning)
  const startCamera = useCallback(async () => {
    setScannedData("")
    setCapturedImage(null)
    setError("")
    setProcessing(false)

    if (!navigator.mediaDevices?.getUserMedia) {
      setError("Camera access is unavailable on this device.")
      setStatus("")
      return
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      })
      streamRef.current = stream

      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
      }
      setCameraReady(true)
      setStatus("Point the camera at a QR code, then tap Capture.")
    } catch (err) {
      console.error(err)
      setError("Unable to access camera. Allow camera permission and refresh.")
      setStatus("")
    }
  }, [])

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop())
      streamRef.current = null
    }
    setCameraReady(false)
  }, [])

  // Capture current frame and decode
  const handleCapture = useCallback(async () => {
    const video = videoRef.current
    const canvas = canvasRef.current
    if (!video || !canvas) return

    // Draw the current video frame to canvas
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    const ctx = canvas.getContext("2d")
    ctx.drawImage(video, 0, 0)

    // Freeze: stop camera and show the captured image
    const imageDataUrl = canvas.toDataURL("image/png")
    stopCamera()
    setCapturedImage(imageDataUrl)
    setProcessing(true)
    setStatus("Analysing captured image...")

    try {
      const result = await QrScanner.scanImage(canvas, {
        returnDetailedScanResult: true,
      })
      setScannedData(result.data)
      setStatus("QR code found!")
      setError("")
    } catch (err) {
      console.error(err)
      setScannedData("")
      setError("No QR code detected in the captured image. Try again.")
      setStatus("")
    } finally {
      setProcessing(false)
    }
  }, [stopCamera])

  // Restart scanning
  const handleScanAgain = useCallback(() => {
    startCamera()
  }, [startCamera])

  // Spacebar to capture
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.code === "Space" && cameraReady && !capturedImage && !processing) {
        e.preventDefault()
        handleCapture()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [cameraReady, capturedImage, processing, handleCapture])

  // Init camera on mount
  useEffect(() => {
    startCamera()
    return () => stopCamera()
  }, [startCamera, stopCamera])

  return (
    <div className="card scanner-card">
      <header className="page-header">
        <div>
          <p className="eyebrow">QR Scanner</p>
          <h1 className="page-title">Scan participant profile codes</h1>
          <p className="page-copy">
            Point the camera at a QR code and tap <strong>Capture</strong> to
            verify.
          </p>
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
        {/* Live camera preview (hidden when image is captured) */}
        <video
          ref={videoRef}
          className="scanner-video"
          muted
          playsInline
          style={{ display: capturedImage ? "none" : "block" }}
        />

        {/* Captured freeze-frame */}
        {capturedImage && (
          <img
            src={capturedImage}
            alt="Captured frame"
            className="scanner-video"
          />
        )}

        {/* Overlay target reticle (only during live preview) */}
        {!capturedImage && (
          <div className="scanner-overlay">
            <div className="scanner-target" />
          </div>
        )}

        {/* Processing spinner overlay */}
        {processing && (
          <div className="scanner-overlay scanner-processing">
            <div className="processing-spinner" />
          </div>
        )}
      </div>

      {/* Hidden canvas for frame capture */}
      <canvas ref={canvasRef} style={{ display: "none" }} />

      {/* Action buttons */}
      <div className="capture-actions">
        {!capturedImage && cameraReady && (
          <button className="capture-button" onClick={handleCapture}>
            <span className="capture-button-ring" />
          </button>
        )}

        {capturedImage && !processing && (
          <button className="primary-button" onClick={handleScanAgain}>
            ↻ Scan Again
          </button>
        )}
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
