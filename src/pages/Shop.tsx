import { useState, useEffect } from "react";
import { ShoppingCart, Search, Filter, Star, ChevronRight, X, Phone, Mail, User, Send, CheckCircle, Heart, Eye } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "../context/AuthContext";
import { API_BASE } from "../config";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  specs: string[];
}

interface ShopProps {
  onOpenAuth: () => void;
}

export default function Shop({ onOpenAuth }: ShopProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { isAuthenticated, user } = useAuth();
  
  // Modals
  const [showExpertModal, setShowExpertModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    fetch(`${API_BASE}/api/products`)
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  const addToCart = async (productId: number) => {
    if (!isAuthenticated) {
      onOpenAuth();
      return;
    }

    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user?.id, productId }),
      });
      if (res.ok) {
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
      }
    } catch (err) {
      console.error("Error adding to cart:", err);
    }
  };

  const addToWishlist = async (productId: number) => {
    if (!isAuthenticated) {
      onOpenAuth();
      return;
    }

    try {
      const res = await fetch("/api/wishlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user?.id, productId }),
      });
      if (res.ok) {
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
      }
    } catch (err) {
      console.error("Error adding to wishlist:", err);
    }
  };

  const handleExpertSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    
    try {
      const res = await fetch("/api/expert-advice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        alert("Your request has been sent successfully!");
        setShowExpertModal(false);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50 pt-32 pb-24 relative">
      {/* Cart Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 right-8 z-[100] bg-secondary text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 border border-primary/20"
          >
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-sm">Added to Cart!</p>
              <p className="text-[10px] text-gray-400">Item successfully added to your selection.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h1 className="text-5xl font-bold mb-4 uppercase tracking-tighter">PARTS & GEAR <span className="text-primary italic">SHOP</span></h1>
            <p className="text-gray-500 max-w-2xl">High-performance components and premium riding gear, personally tested and recommended by Abhishek Tiwari.</p>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 space-y-10">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
                <Search className="w-4 h-4" /> Search
              </h3>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Find parts..." 
                  className="w-full bg-white border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
                <Filter className="w-4 h-4" /> Categories
              </h3>
              <div className="space-y-3">
                {["All", "4-Wheeler", "2-Wheeler", "Universal", "Performance"].map((cat) => (
                  <button 
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`block w-full text-left text-sm py-2 px-3 transition-all ${selectedCategory === cat ? 'bg-primary text-white font-bold' : 'hover:bg-gray-100 text-gray-600'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-secondary p-6 text-white rounded-lg">
              <h4 className="font-bold mb-4 uppercase text-xs tracking-widest text-primary">Need Help?</h4>
              <p className="text-sm text-gray-400 mb-6 leading-relaxed">Not sure which part fits your vehicle? Contact our expert team for guidance.</p>
              <button 
                onClick={() => setShowExpertModal(true)}
                className="w-full py-3 border border-white/20 hover:bg-white hover:text-secondary transition-all text-xs font-bold uppercase tracking-widest"
              >
                Get Expert Advice
              </button>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="flex-1">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <div key={i} className="h-96 bg-gray-200 animate-pulse rounded-lg" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                  <motion.div 
                    key={product.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="bg-white group card-hover border border-gray-100 overflow-hidden"
                  >
                    <div className="relative h-64 overflow-hidden">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-2 py-1 bg-white/90 text-[10px] font-bold uppercase tracking-widest shadow-sm">
                          {product.category}
                        </span>
                      </div>
                      <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            addToWishlist(product.id);
                          }}
                          className="p-3 bg-white/90 backdrop-blur-md rounded-full shadow-lg hover:bg-primary hover:text-white transition-all"
                        >
                          <Heart className="w-5 h-5" />
                        </button>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProduct(product);
                          }}
                          className="p-3 bg-white/90 backdrop-blur-md rounded-full shadow-lg hover:bg-primary hover:text-white transition-all"
                        >
                          <Eye className="w-5 h-5" />
                        </button>
                      </div>
                      <button 
                        onClick={() => addToCart(product.id)}
                        className="absolute bottom-4 right-4 w-12 h-12 bg-primary text-white flex items-center justify-center shadow-lg translate-y-16 group-hover:translate-y-0 transition-transform duration-300"
                      >
                        <ShoppingCart className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-1 mb-2">
                        {[1, 2, 3, 4, 5].map(i => (
                          <Star key={i} className="w-3 h-3 fill-accent text-accent" />
                        ))}
                        <span className="text-[10px] text-gray-400 ml-2">(48 Reviews)</span>
                      </div>
                      <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">{product.name}</h3>
                      <div className="flex justify-between items-center">
                        <span className="text-xl font-bold text-secondary">₹{product.price.toLocaleString()}</span>
                        <button 
                          onClick={() => setSelectedProduct(product)}
                          className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-1 hover:gap-2 transition-all"
                        >
                          Details <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {!loading && filteredProducts.length === 0 && (
              <div className="text-center py-24 bg-white border border-dashed border-gray-200 rounded-lg">
                <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-400">No products found matching your criteria.</h3>
                <button 
                  onClick={() => {setSearchTerm(""); setSelectedCategory("All");}}
                  className="mt-4 text-primary font-bold hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Expert Advice Modal */}
      <AnimatePresence>
        {showExpertModal && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowExpertModal(false)}
              className="absolute inset-0 bg-secondary/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="bg-primary p-8 text-white">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold uppercase tracking-tighter">Expert Advice</h2>
                  <button onClick={() => setShowExpertModal(false)} className="p-2 hover:bg-white/20 rounded-full">
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <p className="text-white/80 text-sm">Fill out the form below and Abhishek's technical team will get back to you shortly.</p>
              </div>
              <form onSubmit={handleExpertSubmit} className="p-8 space-y-6">
                <div className="space-y-4">
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input name="name" required type="text" placeholder="Full Name" className="w-full bg-gray-50 border border-gray-100 pl-12 pr-4 py-4 rounded-xl focus:outline-none focus:border-primary transition-colors" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input name="email" required type="email" placeholder="Email Address" className="w-full bg-gray-50 border border-gray-100 pl-12 pr-4 py-4 rounded-xl focus:outline-none focus:border-primary transition-colors" />
                    </div>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input name="phone" required type="tel" placeholder="Phone Number" className="w-full bg-gray-50 border border-gray-100 pl-12 pr-4 py-4 rounded-xl focus:outline-none focus:border-primary transition-colors" />
                    </div>
                  </div>
                  <textarea name="message" required rows={4} placeholder="Tell us about your vehicle and what you're looking for..." className="w-full bg-gray-50 border border-gray-100 p-4 rounded-xl focus:outline-none focus:border-primary transition-colors resize-none"></textarea>
                </div>
                <button type="submit" className="w-full py-5 bg-secondary text-white font-bold uppercase tracking-widest rounded-xl hover:bg-primary transition-all flex items-center justify-center gap-3">
                  Send Request <Send className="w-5 h-5" />
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Product Details Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-secondary/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
            >
              <button 
                onClick={() => setSelectedProduct(null)} 
                className="absolute top-4 right-4 z-20 p-2 bg-white/80 backdrop-blur-sm hover:bg-white rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              
              <div className="w-full md:w-1/2 h-80 md:h-auto relative">
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6">
                  <span className="px-4 py-2 bg-primary text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-lg">
                    {selectedProduct.category}
                  </span>
                </div>
              </div>

              <div className="w-full md:w-1/2 p-10 md:p-12 space-y-8 overflow-y-auto max-h-[80vh] md:max-h-none">
                <div>
                  <h2 className="text-4xl font-bold uppercase tracking-tighter mb-4">{selectedProduct.name}</h2>
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-3xl font-bold text-primary">₹{selectedProduct.price.toLocaleString()}</span>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map(i => (
                        <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-500 leading-relaxed">{selectedProduct.description}</p>
                </div>

                <div className="space-y-4">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-secondary border-b border-gray-100 pb-2">Specifications</h4>
                  <ul className="grid grid-cols-1 gap-3">
                    {selectedProduct.specs.map((spec, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-4 pt-4">
                  <button 
                    onClick={() => { addToCart(selectedProduct.id); setSelectedProduct(null); }}
                    className="flex-1 py-5 bg-primary text-white font-bold uppercase tracking-widest rounded-xl hover:bg-secondary transition-all flex items-center justify-center gap-3 shadow-lg shadow-primary/20"
                  >
                    Add to Cart <ShoppingCart className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
