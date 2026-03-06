import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-white pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 uppercase tracking-tighter">GET IN <span className="text-primary italic">TOUCH</span></h1>
          <p className="text-gray-500 text-lg">Have a question about a part? Want to collaborate? Or just want to talk about cars? We're all ears.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-12">
            <div className="space-y-8">
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-gray-50 text-primary rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest mb-2">Email Us</h3>
                  <p className="text-gray-500 text-sm">contact@abhishektiwari.com</p>
                  <p className="text-gray-400 text-xs mt-1">Response within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-gray-50 text-primary rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest mb-2">Call Us</h3>
                  <p className="text-gray-500 text-sm">+91 98765 43210</p>
                  <p className="text-gray-400 text-xs mt-1">Mon-Fri: 10am - 6pm</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 bg-gray-50 text-primary rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest mb-2">Visit Us</h3>
                  <p className="text-gray-500 text-sm">Automobile Hub, Main Road, Ranchi</p>
                  <p className="text-gray-400 text-xs mt-1">Jharkhand, India</p>
                </div>
              </div>
            </div>

            <div className="bg-secondary p-8 text-white rounded-2xl shadow-xl">
              <h4 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" /> Business Hours
              </h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li className="flex justify-between border-b border-gray-800 pb-2">
                  <span>Monday - Friday</span>
                  <span className="text-white">10:00 - 18:00</span>
                </li>
                <li className="flex justify-between border-b border-gray-800 pb-2">
                  <span>Saturday</span>
                  <span className="text-white">11:00 - 16:00</span>
                </li>
                <li className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-primary font-bold">Closed</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gray-50 p-10 md:p-16 rounded-3xl border border-gray-100 shadow-sm"
            >
              <h2 className="text-3xl font-bold mb-10 flex items-center gap-3">
                <MessageSquare className="w-8 h-8 text-primary" /> SEND A MESSAGE
              </h2>
              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="Ms_x" 
                      className="w-full bg-white border border-gray-200 px-6 py-4 rounded-xl focus:outline-none focus:border-primary transition-colors"
                    />
                  </div><title>Abhishek Tiwari Vlog</title>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="abc@example.com" 
                      className="w-full bg-white border border-gray-200 px-6 py-4 rounded-xl focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Subject</label>
                  <select className="w-full bg-white border border-gray-200 px-6 py-4 rounded-xl focus:outline-none focus:border-primary transition-colors appearance-none">
                    <option>Product Inquiry</option>
                    <option>Vlog Collaboration</option>
                    <option>Technical Support</option>
                    <option>General Question</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Message</label>
                  <textarea 
                    rows={6} 
                    placeholder="How can we help you today?" 
                    className="w-full bg-white border border-gray-200 px-6 py-4 rounded-xl focus:outline-none focus:border-primary transition-colors resize-none"
                  ></textarea>
                </div>
                <button className="w-full py-5 bg-primary text-white font-bold uppercase tracking-widest rounded-xl hover:bg-secondary transition-all flex items-center justify-center gap-3 shadow-lg shadow-primary/20">
                  Send Message <Send className="w-5 h-5" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
