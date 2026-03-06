import { useState, useEffect } from "react";
import { X, Mail, Lock, User, ArrowRight, Chrome } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "../context/AuthContext";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'OAUTH_AUTH_SUCCESS') {
        login(event.data.user);
        onClose();
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [login, onClose]);

  const handleGoogleLogin = async () => {
    try {
      const res = await fetch('/api/auth/google/url');
      const { url } = await res.json();
      window.open(url, 'google_oauth', 'width=600,height=700');
    } catch (err) {
      setError("Failed to initiate Google login");
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    const endpoint = isLogin ? "/api/login" : "/api/signup";

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (result.success) {
        login(result.user);
        onClose();
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-secondary/80 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl"
          >
            <div className="bg-primary p-8 text-white text-center relative">
              <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-full">
                <X className="w-5 h-5" />
              </button>
              <h2 className="text-3xl font-bold uppercase tracking-tighter mb-2">
                {isLogin ? "Welcome Back" : "Join the Crew"}
              </h2>
              <p className="text-white/80 text-sm">
                {isLogin ? "Login to access your cart and profile." : "Sign up to start your automobile journey."}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              {error && (
                <div className="bg-red-50 text-red-500 text-xs p-3 rounded-lg border border-red-100">
                  {error}
                </div>
              )}
              
              <div className="space-y-4">
                {!isLogin && (
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input name="name" required type="text" placeholder="Full Name" className="w-full bg-gray-50 border border-gray-100 pl-12 pr-4 py-4 rounded-xl focus:outline-none focus:border-primary transition-colors" />
                  </div>
                )}
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input name="email" required type="email" placeholder="Email Address" className="w-full bg-gray-50 border border-gray-100 pl-12 pr-4 py-4 rounded-xl focus:outline-none focus:border-primary transition-colors" />
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input name="password" required type="password" placeholder="Password" className="w-full bg-gray-50 border border-gray-100 pl-12 pr-4 py-4 rounded-xl focus:outline-none focus:border-primary transition-colors" />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full py-5 bg-secondary text-white font-bold uppercase tracking-widest rounded-xl hover:bg-primary transition-all flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {loading ? "Processing..." : (isLogin ? "Login" : "Sign Up")} 
                {!loading && <ArrowRight className="w-5 h-5" />}
              </button>

              <div className="relative py-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-100"></div>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-gray-400 font-bold">Or continue with</span>
                </div>
              </div>

              <button 
                type="button"
                onClick={handleGoogleLogin}
                className="w-full py-4 bg-white border border-gray-100 text-secondary font-bold uppercase tracking-widest text-xs rounded-xl hover:bg-gray-50 transition-all flex items-center justify-center gap-3"
              >
                <Chrome className="w-4 h-4 text-primary" />
                Sign in with Google
              </button>

              <div className="text-center">
                <button 
                  type="button"
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-primary transition-colors"
                >
                  {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Login"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
