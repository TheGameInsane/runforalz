import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LandingPage() {
  const { isAuthenticated } = useAuth();

  const stats = [
    { value: "5K", label: "Run Distance" },
    { value: "500+", label: "Participants" },
    { value: "₹2L+", label: "Raised" },
    { value: "1", label: "Cause" },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#0a0a1a] via-[#1a1040] to-[#0a0a1a]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute w-[500px] h-[500px] -top-[15%] -left-[10%] rounded-full bg-brand-700 blur-[100px] opacity-30 animate-[float_9s_ease-in-out_infinite]" />
          <div className="absolute w-[400px] h-[400px] -bottom-[10%] -right-[8%] rounded-full bg-blue-600 blur-[100px] opacity-30 animate-[float_11s_ease-in-out_infinite_2s]" />
          <div className="absolute w-[250px] h-[250px] top-1/2 left-1/2 rounded-full bg-teal-500 blur-[100px] opacity-20 animate-[float_7s_ease-in-out_infinite_1s]" />
          {/* Grid lines */}
          <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(rgba(124,58,237,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.04) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 grid md:grid-cols-2 items-center gap-12">
          <div className="animate-[fadeInUp_0.6s_ease]">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-brand-500/15 text-brand-300 border border-brand-500/25">
              🟣 Alzheimer's Awareness 2026
            </span>
            <h1 className="font-[family-name:var(--font-family-display)] text-5xl md:text-6xl font-black leading-tight mt-4">
              Run for<br />
              <span className="bg-gradient-to-r from-brand-500 via-blue-500 to-teal-400 bg-clip-text text-transparent bg-[length:200%_200%] animate-[gradient-shift_4s_ease_infinite]">
                Alzheimer
              </span>
            </h1>
            <p className="text-gray-400 text-lg mt-5 max-w-md leading-relaxed">
              Lace up for a cause. Join hundreds of runners in a 5K awareness run to support Alzheimer's research and spread hope.
            </p>
            <div className="flex gap-4 mt-8 flex-wrap">
              {isAuthenticated ? (
                <Link to="/profile" className="px-7 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-brand-600 to-blue-600 shadow-lg shadow-brand-600/25 hover:from-brand-500 hover:to-blue-500 transition-all no-underline">
                  View Your Profile
                </Link>
              ) : (
                <Link to="/register" className="px-7 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-brand-600 to-blue-600 shadow-lg shadow-brand-600/25 hover:from-brand-500 hover:to-blue-500 transition-all no-underline">
                  Register Now →
                </Link>
              )}
              <Link to="/store" className="px-7 py-3 rounded-xl font-semibold text-gray-300 bg-white/[0.06] border border-white/[0.08] hover:border-brand-500 hover:text-white transition-all no-underline">
                Browse Merch
              </Link>
            </div>
          </div>

          <div className="flex items-center justify-center animate-[fadeInUp_0.6s_ease_0.2s] opacity-0 [animation-fill-mode:forwards]">
            <div className="relative w-[300px] h-[300px] animate-[spin-slow_25s_linear_infinite]">
              {["🏃", "💜", "🧠", "🎗️", "❤️", "🏅"].map((emoji, i) => (
                <span key={i} className="absolute text-4xl top-1/2 left-1/2 drop-shadow-lg" style={{
                  transform: `translate(-50%, -50%) rotate(${i * 60}deg) translateY(-130px) rotate(-${i * 60}deg)`,
                  animation: "spin-slow 25s linear infinite reverse"
                }}>
                  {emoji}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-surface-alt">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {stats.map((s, i) => (
              <div key={i} className="bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl rounded-2xl p-7 text-center transition-all hover:bg-white/[0.06] hover:border-brand-500/40">
                <span className="block font-[family-name:var(--font-family-display)] text-3xl font-extrabold bg-gradient-to-r from-brand-400 to-blue-400 bg-clip-text text-transparent">{s.value}</span>
                <span className="block text-sm text-gray-400 mt-1">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-start">
          <div>
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-brand-500/15 text-brand-300 border border-brand-500/25">
              About the Event
            </span>
            <h2 className="font-[family-name:var(--font-family-display)] text-3xl font-bold mt-3 mb-4">Why We Run</h2>
            <p className="text-gray-400 leading-relaxed mb-3">
              Alzheimer's disease affects over 55 million people worldwide. Our annual awareness run brings communities together to raise funds, spread knowledge, and show solidarity.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Every step you take makes a difference. Register today, grab your merch, and join us on race day.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: "📍", title: "Venue", desc: "IIT Madras Campus" },
              { icon: "📅", title: "Date", desc: "Coming Soon" },
              { icon: "⏰", title: "Time", desc: "6:00 AM Onwards" },
              { icon: "🎫", title: "Entry", desc: "Free Registration" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-5 bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl rounded-2xl transition-all hover:bg-white/[0.06] hover:border-brand-500/40">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <strong className="text-sm text-white">{item.title}</strong>
                  <p className="text-xs text-gray-400 mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-10 pb-20 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center p-14 bg-gradient-to-br from-brand-500/10 to-blue-500/5 border border-white/[0.08] backdrop-blur-xl rounded-2xl">
            <h2 className="font-[family-name:var(--font-family-display)] text-3xl font-bold mb-3">Ready to make a difference?</h2>
            <p className="text-gray-400 mb-6">Register now and be part of something bigger.</p>
            <Link to={isAuthenticated ? "/profile" : "/register"} className="px-8 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-brand-600 to-blue-600 shadow-lg shadow-brand-600/25 hover:from-brand-500 hover:to-blue-500 transition-all no-underline">
              {isAuthenticated ? "View Profile" : "Get Started →"}
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-7 border-t border-white/[0.08] bg-surface">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center max-sm:flex-col max-sm:gap-2 max-sm:text-center">
          <p className="text-xs text-gray-500">© 2026 Run for Alzheimer · Shaastra, IIT Madras</p>
          <p className="text-xs text-brand-400">Every step counts. 💜</p>
        </div>
      </footer>
    </div>
  );
}
