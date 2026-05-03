import { useAuth } from "../context/AuthContext";
import { useToast } from "../components/Toast";
import { Link } from "react-router-dom";

const MERCH_ITEMS = [
  { id: 1, name: "Event T-Shirt", description: "Premium cotton tee with Run for Alzheimer branding.", price: 499, emoji: "👕", gradient: "from-brand-800 to-brand-600", tag: "Popular" },
  { id: 2, name: "Runner's Cap", description: "Breathable sports cap with embroidered logo.", price: 299, emoji: "🧢", gradient: "from-[#1e3a5f] to-blue-600" },
  { id: 3, name: "Awareness Wristband", description: "Purple silicone wristband — Alzheimer's awareness.", price: 99, emoji: "💜", gradient: "from-brand-700 to-brand-500", tag: "Best Seller" },
  { id: 4, name: "Sports Water Bottle", description: "750ml insulated steel bottle with event artwork.", price: 599, emoji: "🍶", gradient: "from-teal-700 to-teal-500" },
  { id: 5, name: "Drawstring Bag", description: "Lightweight gym bag perfect for race day.", price: 349, emoji: "🎒", gradient: "from-amber-800 to-amber-500" },
  { id: 6, name: "Finisher Medal", description: "Limited edition collectible finisher medal.", price: 199, emoji: "🏅", gradient: "from-brand-600 to-pink-500", tag: "Limited" },
];

export default function MerchStorePage() {
  const { isAuthenticated } = useAuth();
  const toast = useToast();

  const handleBuy = (item) => {
    if (!isAuthenticated) {
      toast.error("Please register / sign in before purchasing merch!");
      return;
    }
    toast.success(`"${item.name}" added to cart! 🎉`);
  };

  return (
    <div className="min-h-screen pt-24 pb-16 relative overflow-hidden bg-gradient-to-br from-[#0a0a1a] via-[#1a1040] to-[#0a0a1a]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-[450px] h-[450px] top-[5%] -left-[8%] rounded-full bg-brand-700 blur-[100px] opacity-20 animate-[float_10s_ease-in-out_infinite]" />
        <div className="absolute w-[350px] h-[350px] bottom-[10%] -right-[5%] rounded-full bg-teal-500 blur-[100px] opacity-20 animate-[float_8s_ease-in-out_infinite_3s]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12 animate-[fadeInUp_0.5s_ease]">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-brand-500/15 text-brand-300 border border-brand-500/25">
            🛍️ Official Merch
          </span>
          <h1 className="font-[family-name:var(--font-family-display)] text-4xl font-extrabold mt-3 bg-gradient-to-r from-brand-500 via-blue-500 to-teal-400 bg-clip-text text-transparent">
            Merch Store
          </h1>
          <p className="text-gray-400 max-w-lg mx-auto mt-2">
            Grab exclusive Run for Alzheimer merchandise. All proceeds support awareness.
          </p>
          {!isAuthenticated && (
            <div className="inline-flex items-center gap-4 mt-5 px-6 py-3 rounded-xl bg-red-500/[0.08] border border-red-500/20 text-sm text-red-400">
              ⚠️ You must be registered to purchase.
              <Link to="/register" className="px-4 py-1.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-brand-600 to-blue-600 no-underline">Register Now</Link>
            </div>
          )}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MERCH_ITEMS.map((item, i) => (
            <div
              key={item.id}
              className="bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl rounded-2xl overflow-hidden transition-all hover:bg-white/[0.06] hover:border-brand-500/40 hover:shadow-[0_0_30px_rgba(124,58,237,0.15)] animate-[fadeInUp_0.5s_ease] opacity-0 [animation-fill-mode:forwards]"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className={`relative h-48 flex items-center justify-center bg-gradient-to-br ${item.gradient}`}>
                <span className="text-6xl drop-shadow-lg">{item.emoji}</span>
                {item.tag && (
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-[0.7rem] font-bold uppercase bg-brand-500/90 text-white">
                    {item.tag}
                  </span>
                )}
              </div>
              <div className="p-5">
                <h3 className="font-[family-name:var(--font-family-display)] font-bold text-white">{item.name}</h3>
                <p className="text-gray-400 text-sm mt-1 mb-4">{item.description}</p>
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-family-display)] text-xl font-extrabold bg-gradient-to-r from-brand-400 to-blue-400 bg-clip-text text-transparent">
                    ₹{item.price}
                  </span>
                  <button
                    onClick={() => handleBuy(item)}
                    className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-brand-600 to-blue-600 hover:from-brand-500 hover:to-blue-500 shadow-md shadow-brand-600/20 transition-all cursor-pointer"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
