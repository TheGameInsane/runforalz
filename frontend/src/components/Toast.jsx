import { createContext, useContext, useState, useCallback } from "react";

const ToastContext = createContext(null);
export const useToast = () => useContext(ToastContext);

let toastId = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = "info", duration = 3500) => {
    const id = ++toastId;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), duration);
  }, []);

  const success = useCallback((msg) => addToast(msg, "success"), [addToast]);
  const error = useCallback((msg) => addToast(msg, "error"), [addToast]);
  const info = useCallback((msg) => addToast(msg, "info"), [addToast]);
  const loading = useCallback((msg) => addToast(msg, "loading"), [addToast]);

  return (
    <ToastContext.Provider value={{ success, error, info, loading }}>
      {children}
      <div className="fixed top-4 right-4 z-50 flex flex-col gap-3 pointer-events-none">
        {toasts.map((t) => (
          <div 
            key={t.id} 
            className={`px-4 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 min-w-[300px] pointer-events-auto transform transition-all duration-300 animate-[fadeInRight_0.3s_ease-out] bg-[#0a0a1a]/80 border backdrop-blur-2xl ${
              t.type === 'success' ? 'border-green-500/30 shadow-green-500/10' : 
              t.type === 'error' ? 'border-red-500/30 shadow-red-500/10' : 
              t.type === 'loading' ? 'border-blue-500/30 shadow-blue-500/10' :
              'border-white/[0.08] shadow-black/50'
            }`}
          >
            {t.type === 'success' && <div className="flex items-center justify-center w-6 h-6 rounded-full bg-green-500/20 text-green-400 text-sm">✓</div>}
            {t.type === 'error' && <div className="flex items-center justify-center w-6 h-6 rounded-full bg-red-500/20 text-red-400 text-sm">✕</div>}
            {t.type === 'info' && <div className="flex items-center justify-center w-6 h-6 rounded-full bg-white/10 text-white text-sm">ℹ</div>}
            {t.type === 'loading' && <div className="w-5 h-5 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div>}
            
            <span className="text-sm font-medium text-gray-200">{t.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
