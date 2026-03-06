import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ShoppingCart, User, Search, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "../context/AuthContext";

interface NavbarProps {
  onOpenAuth: () => void;
  onOpenCart: () => void;
}

export default function Navbar({ onOpenAuth, onOpenCart }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { isAuthenticated, user } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => setIsOpen(false), [location]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Explore", path: "/explore" },
    { name: "Shop", path: "/shop" },
    { name: "Blog", path: "/blog" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
      scrolled ? "bg-white/90 backdrop-blur-xl shadow-lg py-4" : "bg-transparent py-6"
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform">
            <span className="text-white font-black text-xl">A</span>
          </div>
          <div className="flex flex-col">
            <span className={`font-black text-xl leading-none tracking-tighter ${scrolled ? "text-secondary" : "text-black"}`}>ABHISHEK</span>
            <span className={`text-[10px] font-bold tracking-[0.2em] uppercase ${scrolled ? "text-primary" : "text-white/70"}`}>Tiwari Vlog</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-xs font-bold uppercase tracking-widest transition-all hover:text-primary relative group ${
                location.pathname === link.path 
                  ? (scrolled ? "text-primary" : "text-white") 
                  : (scrolled ? "text-secondary/60" : "text-white/70")
              }`}
            >
              {link.name}
              <span className={`absolute -bottom-2 left-0 h-0.5 bg-primary transition-all duration-300 ${
                location.pathname === link.path ? "w-full" : "w-0 group-hover:w-full"
              }`} />
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button className={`p-2 rounded-full transition-colors ${scrolled ? "hover:bg-gray-100 text-secondary" : "hover:bg-white/10 text-white"}`}>
            <Search className="w-5 h-5" />
          </button>
          
          <button 
            onClick={onOpenCart}
            className={`p-2 rounded-full transition-colors relative ${scrolled ? "hover:bg-gray-100 text-secondary" : "hover:bg-white/10 text-white"}`}
          >
            <ShoppingCart className="w-5 h-5" />
          </button>

          {isAuthenticated ? (
            <Link 
              to="/profile"
              className={`flex items-center gap-3 pl-2 pr-4 py-2 rounded-full transition-all border ${
                scrolled 
                  ? "bg-gray-50 border-gray-100 text-secondary hover:bg-gray-100" 
                  : "bg-white/10 border-white/20 text-white hover:bg-white/20"
              }`}
            >
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest hidden md:block">
                {user?.name.split(' ')[0]}
              </span>
            </Link>
          ) : (
            <button 
              onClick={onOpenAuth}
              className={`px-6 py-2.5 rounded-full font-bold uppercase tracking-widest text-[10px] transition-all ${
                scrolled 
                  ? "bg-secondary text-white hover:bg-primary shadow-lg shadow-secondary/20" 
                  : "bg-white text-secondary hover:bg-primary hover:text-white"
              }`}
            >
              Login
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-xl transition-colors ${scrolled ? "text-secondary hover:bg-gray-100" : "text-white hover:bg-white/10"}`}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-2xl overflow-hidden"
          >
            <div className="p-8 space-y-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="flex items-center justify-between group"
                >
                  <span className={`text-2xl font-black uppercase tracking-tighter transition-colors ${
                    location.pathname === link.path ? "text-primary" : "text-secondary"
                  }`}>
                    {link.name}
                  </span>
                  <ChevronRight className={`w-6 h-6 transition-transform group-hover:translate-x-2 ${
                    location.pathname === link.path ? "text-primary" : "text-gray-300"
                  }`} />
                </Link>
              ))}
              <div className="pt-6 border-t border-gray-100 flex gap-4">
                {isAuthenticated ? (
                  <Link to="/profile" className="flex-grow py-4 bg-gray-50 rounded-2xl flex items-center justify-center gap-3 font-bold uppercase tracking-widest text-xs text-secondary">
                    <User className="w-5 h-5" /> Profile
                  </Link>
                ) : (
                  <button onClick={onOpenAuth} className="flex-grow py-4 bg-primary text-white rounded-2xl font-bold uppercase tracking-widest text-xs shadow-lg shadow-primary/20">
                    Login / Sign Up
                  </button>
                )}
                <button onClick={onOpenCart} className="w-16 h-16 bg-secondary text-white rounded-2xl flex items-center justify-center shadow-lg shadow-secondary/20">
                  <ShoppingCart className="w-6 h-6" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
