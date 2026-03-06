import { motion } from "motion/react";
import { CheckCircle, Shield, Award, Users, ArrowRight } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-secondary text-white">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1920" 
            alt="About Hero" 
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-6xl md:text-8xl font-bold uppercase tracking-tighter mb-6"
          >
            OUR <span className="text-primary italic">STORY</span>
          </motion.h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">Driven by passion, fueled by engineering, and shared with the world.</p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
              <div className="aspect-square bg-gray-100 rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800" 
                  alt="Abhishek Tiwari" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary rounded-3xl -z-10 hidden md:block" />
            </div>
            <div className="space-y-8">
              <h2 className="text-4xl font-bold uppercase tracking-tight leading-tight">
                WHO IS <span className="text-primary">ABHISHEK TIWARI?</span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Abhishek Tiwari is a renowned automobile enthusiast, technical expert, and content creator with a mission to bring the most authentic vehicle experiences to his audience.
              </p>
              <p className="text-gray-500 leading-relaxed">
                Starting from a small garage in Mumbai, Abhishek's passion for engines and aerodynamics led him to create one of India's most respected automobile vlog channels. Today, he doesn't just review cars; he helps thousands of enthusiasts make informed decisions about their next ride and the parts they use.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-6">
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-secondary">10+ Years</div>
                  <div className="text-xs font-bold uppercase tracking-widest text-gray-400">Experience</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-secondary">500+ Vlogs</div>
                  <div className="text-xs font-bold uppercase tracking-widest text-gray-400">Published</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold uppercase tracking-tight mb-4">OUR CORE VALUES</h2>
            <div className="h-1 w-20 bg-primary mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <Shield className="w-10 h-10" />, title: "Integrity", desc: "We provide honest, unbiased reviews. If a machine has flaws, we'll tell you straight." },
              { icon: <Award className="w-10 h-10" />, title: "Excellence", desc: "We only feature parts and gear that meet our rigorous performance standards." },
              { icon: <Users className="w-10 h-10" />, title: "Community", desc: "Our audience is our crew. We build this platform for the love of driving." },
            ].map((value, i) => (
              <div key={i} className="bg-white p-12 rounded-3xl shadow-sm border border-gray-100 text-center space-y-6 group hover:border-primary transition-all">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-50 text-primary rounded-full group-hover:bg-primary group-hover:text-white transition-all">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold uppercase">{value.title}</h3>
                <p className="text-gray-500 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-secondary text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-10 uppercase tracking-tighter">READY TO JOIN THE <span className="text-primary italic">CREW?</span></h2>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="https://www.youtube.com/c/AbhishekTiwariVlog" target="_blank" rel="noreferrer" className="px-10 py-5 bg-primary text-white font-bold uppercase tracking-widest hover:bg-white hover:text-primary transition-all flex items-center gap-3">
              Subscribe Now <CheckCircle className="w-5 h-5" />
            </a>
            <button className="px-10 py-5 border-2 border-white text-white font-bold uppercase tracking-widest hover:bg-white hover:text-secondary transition-all flex items-center gap-3">
              Contact Us <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
