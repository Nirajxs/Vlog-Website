import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingBag, CreditCard, ChevronLeft, CheckCircle, Truck, ShieldCheck, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "../context/AuthContext";

interface CheckoutItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

export default function Checkout() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [items, setItems] = useState<CheckoutItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [formData, setFormData] = useState({
    address: "",
    city: "",
    zip: "",
    phone: ""
  });

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/shop");
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      try {
        // Cart checkout
        const res = await fetch(`/api/cart?userId=${user?.id}`);
        const data = await res.json();
        setItems(data);
      } catch (err) {
        console.error("Error fetching checkout data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user, isAuthenticated, navigate]);

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setProcessing(true);
    try {
      const payload = { userId: user.id };

      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      
      const result = await res.json();
      if (result.success) {
        setOrderSuccess(true);
        setTimeout(() => {
          navigate("/profile");
        }, 3000);
      }
    } catch (err) {
      console.error("Checkout error:", err);
    } finally {
      setProcessing(false);
    }
  };

  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (loading) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (orderSuccess) {
    return (
      <div className="min-h-screen pt-32 flex flex-col items-center justify-center text-center px-4">
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-8"
        >
          <CheckCircle className="w-12 h-12" />
        </motion.div>
        <h1 className="text-4xl font-bold uppercase tracking-tighter mb-4">Order Confirmed!</h1>
        <p className="text-gray-500 max-w-md mb-8">Your high-performance gear is on its way. Redirecting to your orders...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gray-400 hover:text-primary mb-8 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" /> Back to Shop
        </button>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Checkout Form */}
          <div className="flex-grow space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold uppercase tracking-tighter mb-8 flex items-center gap-3">
                <MapPin className="w-6 h-6 text-primary" /> Shipping Details
              </h2>
              <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Delivery Address</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Street address, apartment, suite"
                    className="w-full bg-gray-50 border border-gray-100 px-4 py-4 rounded-xl focus:outline-none focus:border-primary transition-colors"
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">City</label>
                  <input 
                    required
                    type="text" 
                    placeholder="City"
                    className="w-full bg-gray-50 border border-gray-100 px-4 py-4 rounded-xl focus:outline-none focus:border-primary transition-colors"
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">ZIP / Postal Code</label>
                  <input 
                    required
                    type="text" 
                    placeholder="123456"
                    className="w-full bg-gray-50 border border-gray-100 px-4 py-4 rounded-xl focus:outline-none focus:border-primary transition-colors"
                    value={formData.zip}
                    onChange={(e) => setFormData({...formData, zip: e.target.value})}
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Phone Number</label>
                  <input 
                    required
                    type="tel" 
                    placeholder="+91 98765 43210"
                    className="w-full bg-gray-50 border border-gray-100 px-4 py-4 rounded-xl focus:outline-none focus:border-primary transition-colors"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>

                <div className="md:col-span-2 pt-4">
                  <h2 className="text-2xl font-bold uppercase tracking-tighter mb-8 flex items-center gap-3">
                    <CreditCard className="w-6 h-6 text-primary" /> Payment Method
                  </h2>
                  <div className="p-6 border-2 border-primary bg-primary/5 rounded-2xl flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center">
                        <Truck className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="font-bold uppercase tracking-tight">Cash on Delivery</p>
                        <p className="text-xs text-gray-500">Pay when your order arrives</p>
                      </div>
                    </div>
                    <CheckCircle className="w-6 h-6 text-primary" />
                  </div>
                </div>

                <div className="md:col-span-2 pt-8">
                  <button 
                    type="submit"
                    disabled={processing}
                    className="w-full py-6 bg-secondary text-white font-bold uppercase tracking-widest rounded-2xl hover:bg-primary transition-all flex items-center justify-center gap-3 shadow-2xl shadow-secondary/20 disabled:opacity-50"
                  >
                    {processing ? "Processing..." : `Confirm Order - ₹${total.toLocaleString()}`} <ShieldCheck className="w-6 h-6" />
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-96">
            <div className="bg-secondary text-white p-8 rounded-3xl shadow-2xl sticky top-32">
              <h3 className="text-xl font-bold uppercase tracking-tighter mb-8 flex items-center gap-3">
                <ShoppingBag className="w-6 h-6 text-primary" /> Order Summary
              </h3>
              
              <div className="space-y-6 mb-8 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 items-center">
                    <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border border-white/10">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow">
                      <h4 className="font-bold text-xs uppercase tracking-tight line-clamp-1">{item.name}</h4>
                      <p className="text-primary font-bold text-xs">₹{item.price.toLocaleString()} x {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4 pt-6 border-t border-white/10">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Subtotal</span>
                  <span className="font-bold">₹{total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Shipping</span>
                  <span className="text-primary font-bold uppercase text-[10px] tracking-widest">Free</span>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-white/10">
                  <span className="text-lg font-bold uppercase tracking-tighter">Total</span>
                  <span className="text-3xl font-bold text-primary">₹{total.toLocaleString()}</span>
                </div>
              </div>

              <div className="mt-8 p-4 bg-white/5 rounded-xl border border-white/10">
                <p className="text-[10px] text-gray-400 leading-relaxed text-center uppercase tracking-widest">
                  Secure checkout powered by Abhishek Tiwari's Technical Team.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
