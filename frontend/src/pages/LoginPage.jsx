import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../components/Toast";
import OTPModal from "../components/OTPModal";
import { useMutation } from "@apollo/client/react";
import { LOGIN_USER } from "../graphql/mutations";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showOTP, setShowOTP] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { isAuthenticated, login } = useAuth();
  const [loginUser] = useMutation(LOGIN_USER)
  const navigate = useNavigate();
  const toast = useToast();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/profile", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log(email, password);

    if (!email || !password) {
      toast.error("Please fill in all fields.");
      return;
    }

    setSubmitting(true);

    console.log(submitting);
    try {
      const { data } = await loginUser({variables: {email, password}});

      if (data?.loginUser?.statusCode == "OTP_VERIFICATION_PENDING") {
        setShowOTP(true);
        toast.success("OTP sent to your email");
        return;
      }

      if (data?.loginUser?.statusCode == "USER_REGISTERED") {
        login(data.loginUser.user);
        toast.success("Login successful");
      } else {
        toast.error(data.loginUser.message)
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleOTPClose = (success) => {
    setShowOTP(false);
    if (success) navigate("/profile");
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all text-sm";

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden bg-gradient-to-br from-[#0a0a1a] via-[#1a1040] to-[#0a0a1a]">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[350px] h-[350px] -top-[10%] -right-[5%] rounded-full bg-brand-700 blur-[80px] opacity-30 animate-[float_9s_ease-in-out_infinite]" />
        <div className="absolute w-[250px] h-[250px] -bottom-[5%] -left-[5%] rounded-full bg-blue-600 blur-[80px] opacity-30 animate-[float_7s_ease-in-out_infinite_2s]" />
      </div>

      <div className="relative z-10 w-full max-w-md bg-white/[0.04] border border-white/[0.08] backdrop-blur-2xl rounded-2xl p-8 shadow-2xl animate-[fadeInUp_0.5s_ease]">
        <div className="text-center mb-8">
          <span className="text-4xl">🏃</span>
          <h1 className="font-[family-name:var(--font-family-display)] text-2xl font-extrabold mt-3 bg-gradient-to-r from-brand-500 via-blue-500 to-teal-400 bg-clip-text text-transparent">
            Welcome Back
          </h1>
          <p className="text-gray-400 text-sm mt-2">
            Sign in to your Run for Alzheimer account
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="john@example.com"
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-brand-600 to-blue-600 hover:from-brand-500 hover:to-blue-500 shadow-lg shadow-brand-600/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {submitting ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Signing in...
              </span>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-white/10" />
          <span className="text-xs text-gray-500">New here?</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        <Link
          to="/register"
          className="block w-full py-3 rounded-xl text-center font-semibold text-gray-300 bg-white/[0.06] border border-white/[0.08] hover:border-brand-500 hover:text-white transition-all no-underline"
        >
          Create an Account
        </Link>
      </div>

      <OTPModal isOpen={showOTP} onClose={handleOTPClose} email={email} />
    </div>
  );
}
