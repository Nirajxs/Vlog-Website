import { motion, AnimatePresence } from "motion/react";
import { User, Mail, Package, Settings, LogOut, ChevronRight, Shield, Heart, ArrowLeft, Loader2, Trash2, ShoppingBag } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

type View = "dashboard" | "orders" | "wishlist" | "security" | "settings";

export default function ProfilePage() {
  const { user, logout, isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState<View>("dashboard");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any>(null);
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (activeView === "orders") fetchOrders();
    if (activeView === "wishlist") fetchWishlist();
  }, [activeView]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/orders?userId=${user?.id}`);
      const result = await res.json();
      setData(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchWishlist = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/wishlist?userId=${user?.id}`);
      const result = await res.json();
      setData(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const removeFromWishlist = async (id: number) => {
    try {
      await fetch(`/api/wishlist/${id}`, { method: "DELETE" });
      fetchWishlist();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateProfile = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const payload = { ...Object.fromEntries(formData.entries()), userId: user?.id };

    try {
      const res = await fetch("/api/profile/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (result.success) {
        login(result.user);
        setMessage({ type: "success", text: "Profile updated successfully!" });
      } else {
        setMessage({ type: "error", text: result.error });
      }
    } catch (err) {
      setMessage({ type: "error", text: "Update failed" });
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const payload = { ...Object.fromEntries(formData.entries()), userId: user?.id };

    try {
      const res = await fetch("/api/profile/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (result.success) {
        setMessage({ type: "success", text: "Password changed successfully!" });
        (e.target as HTMLFormElement).reset();
      } else {
        setMessage({ type: "error", text: result.error });
      }
    } catch (err) {
      setMessage({ type: "error", text: "Update failed" });
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  const menuItems = [
    { id: "orders", icon: Package, label: "My Orders" },
    { id: "wishlist", icon: Heart, label: "Wishlist" },
    { id: "security", icon: Shield, label: "Security" },
    { id: "settings", icon: Settings, label: "Account Settings" },
  ];

  const renderView = () => {
    switch (activeView) {
      case "orders":
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-4 mb-8">
              <button onClick={() => setActiveView("dashboard")} className="p-2 hover:bg-gray-100 rounded-full">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h2 className="text-2xl font-bold uppercase tracking-tighter">My Orders</h2>
            </div>
            {loading ? (
              <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
            ) : data?.length === 0 ? (
              <div className="text-center py-20 bg-gray-50 rounded-3xl">
                <ShoppingBag className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">No orders yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {data?.map((order: any) => (
                  <div key={order.id} className="bg-gray-50 rounded-3xl p-6 border border-gray-100">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Order #{order.id}</p>
                        <p className="text-sm font-bold uppercase tracking-tight">{new Date(order.created_at).toLocaleDateString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-black text-primary">₹{order.total_amount}</p>
                        <span className="text-[10px] font-black uppercase tracking-widest px-2 py-1 bg-green-100 text-green-600 rounded-full">{order.status}</span>
                      </div>
                    </div>
                    <div className="flex gap-2 overflow-x-auto pb-2">
                      {order.items.map((item: any) => (
                        <img key={item.id} src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-xl border border-gray-200" />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      case "wishlist":
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-4 mb-8">
              <button onClick={() => setActiveView("dashboard")} className="p-2 hover:bg-gray-100 rounded-full">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h2 className="text-2xl font-bold uppercase tracking-tighter">Wishlist</h2>
            </div>
            {loading ? (
              <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
            ) : data?.length === 0 ? (
              <div className="text-center py-20 bg-gray-50 rounded-3xl">
                <Heart className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">Wishlist is empty</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {data?.map((item: any) => (
                  <div key={item.wishlist_id} className="bg-gray-50 rounded-3xl p-4 border border-gray-100 flex items-center gap-4">
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-2xl" />
                    <div className="flex-grow">
                      <h4 className="font-bold uppercase tracking-tight text-secondary">{item.name}</h4>
                      <p className="text-primary font-black">₹{item.price}</p>
                    </div>
                    <button onClick={() => removeFromWishlist(item.wishlist_id)} className="p-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      case "security":
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-4 mb-8">
              <button onClick={() => setActiveView("dashboard")} className="p-2 hover:bg-gray-100 rounded-full">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h2 className="text-2xl font-bold uppercase tracking-tighter">Security</h2>
            </div>
            <form onSubmit={handleUpdatePassword} className="space-y-6 bg-gray-50 p-8 rounded-[40px] border border-gray-100">
              {message.text && (
                <div className={`p-4 rounded-2xl text-xs font-bold uppercase tracking-widest ${message.type === 'success' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                  {message.text}
                </div>
              )}
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 block">Current Password</label>
                  <input name="currentPassword" required type="password" className="w-full bg-white border border-gray-100 px-6 py-4 rounded-2xl focus:outline-none focus:border-primary transition-colors" />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 block">New Password</label>
                  <input name="newPassword" required type="password" className="w-full bg-white border border-gray-100 px-6 py-4 rounded-2xl focus:outline-none focus:border-primary transition-colors" />
                </div>
              </div>
              <button disabled={loading} type="submit" className="w-full py-5 bg-secondary text-white font-bold uppercase tracking-widest rounded-2xl hover:bg-primary transition-all disabled:opacity-50">
                {loading ? "Updating..." : "Change Password"}
              </button>
            </form>
          </div>
        );
      case "settings":
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-4 mb-8">
              <button onClick={() => setActiveView("dashboard")} className="p-2 hover:bg-gray-100 rounded-full">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h2 className="text-2xl font-bold uppercase tracking-tighter">Account Settings</h2>
            </div>
            <form onSubmit={handleUpdateProfile} className="space-y-6 bg-gray-50 p-8 rounded-[40px] border border-gray-100">
              {message.text && (
                <div className={`p-4 rounded-2xl text-xs font-bold uppercase tracking-widest ${message.type === 'success' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                  {message.text}
                </div>
              )}
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 block">Full Name</label>
                  <input name="name" defaultValue={user.name} required type="text" className="w-full bg-white border border-gray-100 px-6 py-4 rounded-2xl focus:outline-none focus:border-primary transition-colors" />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2 block">Email Address</label>
                  <input name="email" defaultValue={user.email} required type="email" className="w-full bg-white border border-gray-100 px-6 py-4 rounded-2xl focus:outline-none focus:border-primary transition-colors" />
                </div>
              </div>
              <button disabled={loading} type="submit" className="w-full py-5 bg-secondary text-white font-bold uppercase tracking-widest rounded-2xl hover:bg-primary transition-all disabled:opacity-50">
                {loading ? "Saving..." : "Update Profile"}
              </button>
            </form>
          </div>
        );
      default:
        return (
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <h2 className="text-xl font-bold uppercase tracking-widest text-gray-400">Dashboard</h2>
              <div className="space-y-4">
                {menuItems.map((item, idx) => (
                  <button 
                    key={idx}
                    onClick={() => { setActiveView(item.id as View); setMessage({ type: "", text: "" }); }}
                    className="w-full flex items-center justify-between p-6 bg-gray-50 hover:bg-primary hover:text-white rounded-3xl transition-all group border border-gray-100"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-white rounded-2xl shadow-sm group-hover:bg-white/20">
                        <item.icon className="w-6 h-6 text-primary group-hover:text-white" />
                      </div>
                      <span className="font-bold uppercase tracking-tight">{item.label}</span>
                    </div>
                    <ChevronRight className="w-5 h-5 opacity-30 group-hover:opacity-100" />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-8">
              <h2 className="text-xl font-bold uppercase tracking-widest text-gray-400">Membership</h2>
              <div className="bg-secondary p-8 rounded-[32px] text-white relative overflow-hidden">
                <div className="relative z-10">
                  <h3 className="text-lg font-bold uppercase tracking-tight mb-2">Pro Member</h3>
                  <p className="text-xs text-white/70 mb-6">You have access to exclusive automobile content and early product releases.</p>
                  <button className="w-full py-3 bg-white text-secondary font-bold uppercase tracking-widest text-xs rounded-xl hover:bg-gray-100 transition-colors">
                    Upgrade Plan
                  </button>
                </div>
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/5 rounded-full -mb-16 -mr-16" />
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[40px] overflow-hidden shadow-xl border border-gray-100"
        >
          {/* Profile Header */}
          <div className="bg-primary p-12 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
            <div className="relative flex flex-col md:flex-row items-center gap-8">
              <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-2xl border-4 border-white/20">
                <User className="w-16 h-16 text-primary" />
              </div>
              <div className="text-center md:text-left">
                <h1 className="text-4xl font-bold uppercase tracking-tighter mb-2">{user.name}</h1>
                <div className="flex items-center gap-2 text-white/80">
                  <Mail className="w-4 h-4" />
                  <span className="text-sm font-medium">{user.email}</span>
                </div>
              </div>
              <div className="md:ml-auto">
                <button 
                  onClick={() => { logout(); navigate("/"); }}
                  className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-full flex items-center gap-2 transition-all border border-white/20 font-bold uppercase tracking-widest text-xs"
                >
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              </div>
            </div>
          </div>

          {/* Profile Content */}
          <div className="p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeView}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                {renderView()}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
