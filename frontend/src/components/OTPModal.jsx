import { useState, useRef, useEffect } from "react";
import { useMutation } from "@apollo/client/react";
import { VERIFY_OTP } from "../graphql/mutations";
import { useAuth } from "../context/AuthContext";
import { useToast } from "./Toast";

export default function OTPModal({ isOpen, onClose, email }) {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [verifying, setVerifying] = useState(false);
  const inputRefs = useRef([]);
  const { login } = useAuth();
  const toast = useToast();
  const [verifyOTPMutation] = useMutation(VERIFY_OTP);

  useEffect(() => {
    if (isOpen && inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, [isOpen]);

  const handleChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    if (value && index < 3) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const otpValue = parseInt(otp.join(""));
    if (otp.join("").length < 4) {
      toast.error("Please enter the full 4-digit OTP");
      return;
    }
    setVerifying(true);
    try {
      const { data } = await verifyOTPMutation({
        variables: { otp: otpValue, email },
      });
      const res = data.verifyOTP;
      console.log(res.statusCode)
      if (res.statusCode === "USER_REGISTERED") {
        // USER_REGISTERED
        login(res.user, res.message);
        toast.success("Registration successful! Welcome aboard 🎉");
        onClose(true);
      } else if (res.statusCode == "INVALID_OTP") {
        toast.error("Invalid OTP. Please try again.");
        setOtp(["", "", "", ""]);
        inputRefs.current[0]?.focus();
      } else {
        toast.error(res.message);
      }
    } catch (err) {
      toast.error("Verification failed. Please try again.");
    } finally {
      setVerifying(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-[fadeIn_0.2s_ease]">
      <div className="relative w-full max-w-md mx-4 p-8 rounded-2xl border border-white/10 bg-[#12122a]/95 backdrop-blur-xl shadow-2xl">
        {/* Close button */}
        <button
          onClick={() => onClose(false)}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors text-xl cursor-pointer"
        >
          ✕
        </button>

        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-4xl mb-3">📧</div>
          <h2 className="font-[family-name:var(--font-family-display)] text-2xl font-bold text-white mb-2">
            Verify Your Email
          </h2>
          <p className="text-gray-400 text-sm">
            We've sent a 4-digit OTP to <span className="text-brand-400 font-semibold">{email}</span>
          </p>
        </div>

        {/* OTP Inputs */}
        <div className="flex justify-center gap-3 mb-8">
          {otp.map((digit, i) => (
            <input
              key={i}
              ref={(el) => (inputRefs.current[i] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              className="w-16 h-16 text-center text-2xl font-bold rounded-xl border-2 border-white/10 bg-white/5 text-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 outline-none transition-all"
            />
          ))}
        </div>

        {/* Verify button */}
        <button
          onClick={handleVerify}
          disabled={verifying}
          className="w-full py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-brand-600 to-blue-600 hover:from-brand-500 hover:to-blue-500 shadow-lg shadow-brand-600/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          {verifying ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Verifying...
            </span>
          ) : (
            "Verify OTP"
          )}
        </button>

        <p className="text-center text-gray-500 text-xs mt-5">
          Didn't receive the OTP? Check your spam folder.
        </p>
      </div>
    </div>
  );
}
