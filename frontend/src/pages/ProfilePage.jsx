import { QRCodeCanvas, QRCodeSVG } from "qrcode.react";
import { useAuth } from "../context/AuthContext";

export default function ProfilePage() {
  const { user } = useAuth();

  const formatDate = (d) => {
    if (!d) return "N/A";
    return new Date(d).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" });
  };

  const infoRows = [
    { icon: "📧", label: "Email", value: user.email },
    { icon: "📅", label: "Registered", value: formatDate(user.createdAt) },
    { icon: "🎂", label: "Date of Birth", value: user.dob || "Not provided" },
    { icon: "📱", label: "Phone", value: user.phoneNumber || "Not provided" },
    { icon: "⚧", label: "Gender", value: user.gender ? user.gender.charAt(0).toUpperCase() + user.gender.slice(1) : "Not provided" },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 relative overflow-hidden bg-gradient-to-br from-[#0a0a1a] via-[#1a1040] to-[#0f2040]">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[500px] h-[500px] -top-[10%] -right-[10%] rounded-full bg-brand-700 blur-[100px] opacity-25 animate-[float_9s_ease-in-out_infinite]" />
        <div className="absolute w-[350px] h-[350px] -bottom-[5%] -left-[5%] rounded-full bg-blue-600 blur-[100px] opacity-25 animate-[float_11s_ease-in-out_infinite_2s]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12 animate-[fadeInUp_0.5s_ease]">
          <div className="w-22 h-22 mx-auto mb-4 rounded-full bg-gradient-to-r from-brand-500 to-blue-500 flex items-center justify-center text-4xl font-extrabold text-white shadow-[0_0_30px_rgba(124,58,237,0.3)]">
            {user.name?.charAt(0).toUpperCase()}
          </div>
          <h1 className="font-[family-name:var(--font-family-display)] text-3xl font-extrabold text-white">{user.name}</h1>
          <span className="inline-flex items-center gap-1.5 mt-3 px-4 py-1.5 rounded-full text-xs font-semibold bg-brand-500/15 text-brand-300 border border-brand-500/25">
            ✅ Registered Participant
          </span>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 gap-7 max-w-4xl mx-auto">
          {/* Info Card */}
          <div className="bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl rounded-2xl p-8 transition-all hover:bg-white/[0.06] hover:border-brand-500/40 hover:shadow-[0_0_30px_rgba(124,58,237,0.15)] animate-[fadeInUp_0.5s_ease_0.1s] opacity-0 [animation-fill-mode:forwards]">
            <h2 className="font-[family-name:var(--font-family-display)] text-lg font-bold text-brand-300 mb-6">Your Details</h2>
            <div className="space-y-4">
              {infoRows.map((row, i) => (
                <div key={i} className="flex justify-between items-center py-3 border-b border-white/[0.06] last:border-b-0">
                  <span className="text-sm text-gray-400">{row.icon} {row.label}</span>
                  <span className="text-sm font-semibold text-white text-right">{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* QR Card */}
          <div className="bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl rounded-2xl p-8 text-center transition-all hover:bg-white/[0.06] hover:border-brand-500/40 hover:shadow-[0_0_30px_rgba(124,58,237,0.15)] animate-[fadeInUp_0.5s_ease_0.2s] opacity-0 [animation-fill-mode:forwards]">
            <h2 className="font-[family-name:var(--font-family-display)] text-lg font-bold text-brand-300 mb-2">Attendance QR Code</h2>
            <p className="text-gray-400 text-sm mb-6">Show this at the offline attendance center</p>
            <div className="inline-flex p-6 rounded-2xl bg-brand-500/[0.08] border border-brand-500/15 animate-[pulse-glow_3s_ease-in-out_infinite]">
              <QRCodeCanvas value={user.id} size={200} bgColor="transparent" fgColor="#e0d4ff" level="H" />
            </div>
            <p className="mt-4 text-xs text-gray-500">
              ID: <code className="bg-white/[0.06] px-2 py-1 rounded text-xs break-all">{user.id}</code>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
