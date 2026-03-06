import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Play, Star, Shield, Zap, Users, MessageSquare, Instagram, Youtube, Twitter, ChevronDown, CheckCircle2, Award, Globe, Wrench } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const stats = [
    { label: "Subscribers", value: "500K+", icon: Youtube },
    { label: "Vlogs Uploaded", value: "1,200+", icon: Play },
    { label: "Parts Sold", value: "10K+", icon: Zap },
    { label: "Happy Clients", value: "8K+", icon: Users },
  ];

  const categories = [
    { name: "4-Wheelers", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800", count: "150+ Items" },
    { name: "2-Wheelers", image: "https://images.unsplash.com/photo-1558981403-c5f91cbba527?auto=format&fit=crop&q=80&w=800", count: "200+ Items" },
    { name: "Performance", image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800", count: "80+ Items" },
  ];

  const testimonials = [
    { name: "Rahul Sharma", role: "Car Enthusiast", text: "Abhishek's advice on turbo upgrades saved me thousands. The parts from his shop are top-notch quality.", rating: 5 },
    { name: "Priya Patel", role: "Bike Rider", text: "Finally a place where I can find genuine riding gear. The carbon fiber helmet is a lifesaver!", rating: 5 },
    { name: "Amit Verma", role: "Professional Racer", text: "The performance tuning vlogs are the best in India. Clear, technical, and very helpful.", rating: 5 },
  ];

  const faqs = [
    { q: "How do I choose the right part for my car?", a: "You can use our 'Get Expert Advice' feature in the shop section. Our technical team will review your vehicle details and suggest the best fit." },
    { q: "Do you ship across India?", a: "Yes, we provide pan-India shipping for all our products with real-time tracking." },
    { q: "Are the parts genuine?", a: "Every part sold on our platform is personally verified by Abhishek Tiwari and sourced directly from authorized manufacturers." },
    { q: "Can I return a product?", a: "We have a 7-day easy return policy for unused and unopened products." },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-secondary">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1920" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-40 scale-105 animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-secondary/60 via-transparent to-secondary" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 bg-primary text-white text-[10px] font-black uppercase tracking-[0.3em] rounded-full mb-8 shadow-xl shadow-primary/20">
              India's #1 Automobile Vlog
            </span>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white mb-8 tracking-tighter leading-[0.85] uppercase">
              Drive the <br />
              <span className="text-primary italic">Extreme</span>
            </h1>
            <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
              Join Abhishek Tiwari on a journey through the world of high-performance machines, custom builds, and epic road adventures.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link to="/explore" className="group relative px-10 py-5 bg-primary text-white font-bold uppercase tracking-widest text-xs rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-primary/30">
                <span className="relative z-10 flex items-center gap-3">
                  Explore Vlogs <Play className="w-4 h-4 fill-current" />
                </span>
              </Link>
              <Link to="/shop" className="group px-10 py-5 bg-white/10 backdrop-blur-md text-white border border-white/20 font-bold uppercase tracking-widest text-xs rounded-full hover:bg-white hover:text-secondary transition-all">
                Shop Parts
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
          <ChevronDown className="w-8 h-8 text-white" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {stats.map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center group"
              >
                <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-500 rotate-3 group-hover:rotate-12">
                  <stat.icon className="w-8 h-8" />
                </div>
                <h3 className="text-4xl font-black text-secondary mb-1 tracking-tighter">{stat.value}</h3>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <span className="text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">Premium Selection</span>
              <h2 className="text-5xl md:text-6xl font-black text-secondary uppercase tracking-tighter leading-none">
                Shop by <span className="text-primary italic">Category</span>
              </h2>
            </div>
            <Link to="/shop" className="group flex items-center gap-3 text-xs font-black uppercase tracking-widest text-secondary hover:text-primary transition-colors">
              View All Parts <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((cat, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="relative h-[500px] rounded-[40px] overflow-hidden group cursor-pointer shadow-2xl shadow-black/5"
              >
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                <div className="absolute bottom-0 left-0 p-10 w-full">
                  <span className="text-primary font-bold text-[10px] uppercase tracking-widest mb-2 block">{cat.count}</span>
                  <h3 className="text-3xl font-black text-white uppercase tracking-tighter mb-6">{cat.name}</h3>
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-500">
                    <ArrowRight className="w-6 h-6" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-32 bg-secondary text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <span className="text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">Our Commitment</span>
              <h2 className="text-5xl md:text-7xl font-black mb-10 uppercase tracking-tighter leading-none">
                Built on <br />
                <span className="text-primary italic">Integrity</span>
              </h2>
              <p className="text-white/60 text-lg mb-12 leading-relaxed font-medium">
                We don't just sell parts; we share a passion. Every product in our store and every tip in our vlogs is backed by years of hands-on experience and real-world testing.
              </p>
              <div className="space-y-8">
                {[
                  { title: "Expert Verification", desc: "Every part is tested on our own project vehicles.", icon: Shield },
                  { title: "Community First", desc: "Join thousands of enthusiasts in our growing community.", icon: Users },
                  { title: "Fast Delivery", desc: "Quick shipping to get you back on the road faster.", icon: Zap }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-6 group">
                    <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                      <item.icon className="w-6 h-6 text-primary group-hover:text-white" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold uppercase tracking-tight mb-1">{item.title}</h4>
                      <p className="text-white/40 text-sm font-medium">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-[60px] overflow-hidden rotate-3 shadow-2xl">
                <img src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=1000" alt="Workshop" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-primary p-10 rounded-[40px] shadow-2xl -rotate-6 hidden md:block">
                <div className="text-5xl font-black mb-1 tracking-tighter">10+</div>
                <div className="text-[10px] font-black uppercase tracking-widest opacity-80">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">Testimonials</span>
            <h2 className="text-5xl font-black text-secondary uppercase tracking-tighter">What Our <span className="text-primary italic">Community</span> Says</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-gray-50 p-10 rounded-[40px] border border-gray-100 relative group hover:bg-white hover:shadow-2xl transition-all duration-500"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-gray-600 font-medium mb-8 leading-relaxed italic">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                    {t.name[0]}
                  </div>
                  <div>
                    <h4 className="font-bold uppercase tracking-tight text-secondary">{t.name}</h4>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{t.role}</p>
                  </div>
                </div>
                <MessageSquare className="absolute top-10 right-10 w-12 h-12 text-gray-100 group-hover:text-primary/10 transition-colors" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Partners */}
      <section className="py-24 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center gap-2 font-black text-2xl tracking-tighter uppercase"><Award className="w-8 h-8" /> Brembo</div>
            <div className="flex items-center gap-2 font-black text-2xl tracking-tighter uppercase"><Zap className="w-8 h-8" /> Akrapovic</div>
            <div className="flex items-center gap-2 font-black text-2xl tracking-tighter uppercase"><Globe className="w-8 h-8" /> Michelin</div>
            <div className="flex items-center gap-2 font-black text-2xl tracking-tighter uppercase"><Shield className="w-8 h-8" /> Motul</div>
            <div className="flex items-center gap-2 font-black text-2xl tracking-tighter uppercase"><CheckCircle2 className="w-8 h-8" /> Ohlins</div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">Support</span>
            <h2 className="text-5xl font-black text-secondary uppercase tracking-tighter">Frequently Asked <span className="text-primary italic">Questions</span></h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border border-gray-100 rounded-3xl overflow-hidden">
                <button 
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-8 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-bold uppercase tracking-tight text-secondary">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 transition-transform ${activeFaq === idx ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {activeFaq === idx && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-8 pb-8 text-gray-500 text-sm font-medium leading-relaxed"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Feed Mock */}
      <section className="py-32 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="text-primary font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">Social Feed</span>
              <h2 className="text-5xl font-black text-secondary uppercase tracking-tighter">Follow the <span className="text-primary italic">Journey</span></h2>
            </div>
            <div className="flex gap-4">
              <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-primary hover:text-white transition-all"><Instagram className="w-5 h-5" /></button>
              <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-primary hover:text-white transition-all"><Youtube className="w-5 h-5" /></button>
              <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-primary hover:text-white transition-all"><Twitter className="w-5 h-5" /></button>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=400",
              "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=400",
              "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=400",
              "https://images.unsplash.com/photo-1616455579100-2ceaa4eb2d37?auto=format&fit=crop&q=80&w=400"
            ].map((img, i) => (
              <div key={i} className="aspect-square rounded-3xl overflow-hidden group relative">
                <img src={img} alt="Feed" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Instagram className="w-8 h-8 text-white" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-32 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-5xl md:text-7xl font-black text-white mb-8 uppercase tracking-tighter leading-none">
            Don't miss <br />
            the <span className="text-secondary italic">Action</span>
          </h2>
          <p className="text-white/80 text-lg mb-12 font-medium">
            Subscribe to get early access to vlogs, exclusive product drops, and performance tuning tips.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-grow px-8 py-5 bg-white/10 border border-white/20 rounded-full text-white placeholder:text-white/50 focus:outline-none focus:bg-white/20 transition-all font-bold uppercase tracking-widest text-xs"
            />
            <button className="px-10 py-5 bg-white text-primary font-black uppercase tracking-widest text-xs rounded-full hover:bg-secondary hover:text-white transition-all shadow-2xl">
              Join Now
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
