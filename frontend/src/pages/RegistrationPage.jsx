import { useState } from "react";
import { useMutation } from "@apollo/client/react";
import { Link, useNavigate } from "react-router-dom";
import { SEND_OTP } from "../graphql/mutations";
import { useToast } from "../components/Toast";
import OTPModal from "../components/OTPModal";

export default function RegistrationPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "", gender: "", dob: "", phoneNumber: "" });
  const [showOTP, setShowOTP] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const toast = useToast();
  const navigate = useNavigate();
  const [sendOTP] = useMutation(SEND_OTP);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }
    if (form.password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }
    setSubmitting(true);
    try {
      const { data } = await sendOTP({
        variables: {
          name: form.name,
          email: form.email,
          password: form.password,
          gender: form.gender,
          dob: form.dob || null,
          phoneNumber: form.phoneNumber || null,
        },
      });
      const res = data.sendOTP;
      if (res.statusCode == "OTP_SENT" || res.statusCode == "OTP_VERIFICATION_PENDING") {
        // OTP_SENT or OTP_VERIFICATION_PENDING
        toast.success("OTP sent to your email!");
        setShowOTP(true);
        console.log(res.statusCode)
      } else if (res.statusCode == "USER_REGISTERED") {
        toast.error("This email is already registered. Please login instead.");
        console.log(res.statusCode)
      } else {
        toast.error(res.message);
        console.log(res.statusCode)
      }
    } catch (err) {
      toast.error("Registration failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleOTPClose = (success) => {
    setShowOTP(false);
    if (success) navigate("/profile");
  };

  const inputClass = "w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all text-sm";
  const labelClass = "block text-sm font-medium text-gray-300 mb-1.5";

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-24 relative overflow-hidden bg-gradient-to-br from-[#0a0a1a] via-[#1a1040] to-[#0a0a1a]">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[400px] h-[400px] -top-[10%] -left-[5%] rounded-full bg-brand-600 blur-[80px] opacity-30 animate-[float_8s_ease-in-out_infinite]" />
        <div className="absolute w-[300px] h-[300px] -bottom-[5%] -right-[5%] rounded-full bg-blue-600 blur-[80px] opacity-30 animate-[float_10s_ease-in-out_infinite_1s]" />
      </div>

      <div className="relative z-10 w-full max-w-lg bg-white/[0.04] border border-white/[0.08] backdrop-blur-2xl rounded-2xl p-8 shadow-2xl animate-[fadeInUp_0.5s_ease]">
        <div className="text-center mb-8">
          <span className="text-4xl">🏃</span>
          <h1 className="font-[family-name:var(--font-family-display)] text-2xl font-extrabold mt-3 bg-gradient-to-r from-brand-500 via-blue-500 to-teal-400 bg-clip-text text-transparent">
            Create Your Account
          </h1>
          <p className="text-gray-400 text-sm mt-2">Join the Run for Alzheimer movement</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className={labelClass}>Full Name *</label>
            <input name="name" value={form.name} onChange={handleChange} required placeholder="John Doe" className={inputClass} />
          </div>

          <div>
            <label className={labelClass}>Email *</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="john@example.com" className={inputClass} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Password *</label>
              <input name="password" type="password" value={form.password} onChange={handleChange} required placeholder="••••••••" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Confirm Password *</label>
              <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} required placeholder="••••••••" className={inputClass} />
            </div>
          </div>

          <div>
            <label className={labelClass}>Gender *</label>
            <select name="gender" value={form.gender} onChange={handleChange} required className={`${inputClass} cursor-pointer`}>
              <option className=" text-black!" value="" disabled>Select gender</option>
              <option className=" text-black!" value="male">Male</option>
              <option className=" text-black!" value="female">Female</option>
              <option className=" text-black!" value="other">Other</option>
              <option className=" text-black!" value="prefer_not_to_say">Prefer not to say</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Date of Birth</label>
              <input name="dob" type="date" value={form.dob} onChange={handleChange} className={`${inputClass} cursor-pointer`} />
            </div>
            <div>
              <label className={labelClass}>Phone Number</label>
              <input name="phoneNumber" type="tel" value={form.phoneNumber} onChange={handleChange} placeholder="+91 98765 43210" className={inputClass} />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 mt-2 rounded-xl font-semibold text-white bg-gradient-to-r from-brand-600 to-blue-600 hover:from-brand-500 hover:to-blue-500 shadow-lg shadow-brand-600/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {submitting ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Registering...
              </span>
            ) : "Register & Verify Email"}
          </button>
        </form>

        <p className="text-center text-gray-500 text-sm mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-brand-400 hover:text-brand-300 font-semibold">Sign In</Link>
        </p>
      </div>

      <OTPModal isOpen={showOTP} onClose={handleOTPClose} email={form.email} />
    </div>
  );
}
