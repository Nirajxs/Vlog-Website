import { useState } from "react";
import { motion } from "motion/react";
import { Play, Calendar, User, ArrowRight, Youtube } from "lucide-react";

const initialVlogs = [
  {
    id: 1,
    title: "Testing the 2024 Superbike on Coastal Roads",
    thumbnail: "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?auto=format&fit=crop&q=80&w=800",
    date: "March 1, 2024",
    views: "120K",
    duration: "15:24",
    category: "Superbikes"
  },
  {
    id: 2,
    title: "Off-Roading Adventure: 4x4 Beast in the Mountains",
    thumbnail: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800",
    date: "February 24, 2024",
    views: "85K",
    duration: "22:10",
    category: "Off-Road"
  },
  {
    id: 3,
    title: "Restoring a Classic 1967 Muscle Car",
    thumbnail: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800",
    date: "February 15, 2024",
    views: "210K",
    duration: "45:00",
    category: "Restoration"
  },
  {
    id: 4,
    title: "The Future of Electric Vehicles: Full Review",
    thumbnail: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=800",
    date: "February 5, 2024",
    views: "95K",
    duration: "18:45",
    category: "EVs"
  }
];

const extraVlogs = [
  {
    id: 5,
    title: "Night Drive: Exploring Mumbai's Skyline",
    thumbnail: "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?auto=format&fit=crop&q=80&w=800",
    date: "January 28, 2024",
    views: "150K",
    duration: "12:30",
    category: "Lifestyle"
  },
  {
    id: 6,
    title: "Modified GTR vs Stock Supercar: Drag Race",
    thumbnail: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=800",
    date: "January 20, 2024",
    views: "300K",
    duration: "08:15",
    category: "Racing"
  },
  {
    id: 7,
    title: "Hidden Gems: Best Riding Routes in India",
    thumbnail: "https://images.unsplash.com/photo-1444491741275-3747c53c99b4?auto=format&fit=crop&q=80&w=800",
    date: "January 12, 2024",
    views: "60K",
    duration: "30:45",
    category: "Travel"
  },
  {
    id: 8,
    title: "Engine Rebuild: Step by Step Guide",
    thumbnail: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=800",
    date: "January 5, 2024",
    views: "180K",
    duration: "55:20",
    category: "Technical"
  }
];

export default function Explore() {
  const [visibleVlogs, setVisibleVlogs] = useState(initialVlogs);
  const [hasMore, setHasMore] = useState(true);

  const loadMore = () => {
    setVisibleVlogs([...visibleVlogs, ...extraVlogs]);
    setHasMore(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Banner */}
      <section className="bg-secondary py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 uppercase tracking-tighter">EXPLORE THE <span className="text-primary italic">VLOGS</span></h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg mb-10">
              Go behind the scenes and experience the thrill of the open road. From technical reviews to epic road trips.
            </p>
            <a 
              href="https://www.youtube.com/c/AbhishekTiwariVlog" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-3 px-10 py-5 bg-primary text-white font-bold uppercase tracking-widest hover:bg-white hover:text-primary transition-all"
            >
              Subscribe on YouTube <Youtube className="w-6 h-6" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Vlog Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {visibleVlogs.map((vlog, i) => (
              <motion.div 
                key={vlog.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-video overflow-hidden rounded-xl mb-6 shadow-lg">
                  <img 
                    src={vlog.thumbnail} 
                    alt={vlog.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                  <div className="absolute bottom-4 right-4 px-2 py-1 bg-black/80 text-white text-[10px] font-bold rounded">
                    {vlog.duration}
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center shadow-xl">
                      <Play className="w-6 h-6 fill-white text-white ml-1" />
                    </div>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-primary text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
                      {vlog.category}
                    </span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-4 text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {vlog.date}</span>
                    <span className="flex items-center gap-1"><User className="w-3 h-3" /> Abhishek Tiwari</span>
                    <span className="text-primary">{vlog.views} Views</span>
                  </div>
                  <h3 className="text-2xl font-bold group-hover:text-primary transition-colors leading-tight">
                    {vlog.title}
                  </h3>
                  <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed">
                    Join us as we dive deep into the performance, handling, and unique features of this machine. We leave no stone unturned in this comprehensive review.
                  </p>
                  <button className="text-xs font-bold uppercase tracking-widest text-secondary flex items-center gap-2 group-hover:text-primary transition-colors pt-2">
                    Watch Full Vlog <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {hasMore && (
            <div className="mt-20 text-center">
              <button 
                onClick={loadMore}
                className="px-12 py-5 border-2 border-secondary text-secondary font-bold uppercase tracking-widest hover:bg-secondary hover:text-white transition-all"
              >
                Load More Vlogs
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="py-24 bg-gray-50 border-y border-gray-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6 uppercase tracking-tight">Never Miss a Ride</h2>
          <p className="text-gray-600 mb-10">Subscribe to our newsletter to get exclusive behind-the-scenes content, early access to shop drops, and automobile tips directly in your inbox.</p>
          <form className="flex flex-col sm:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-1 px-6 py-4 bg-white border border-gray-200 focus:outline-none focus:border-primary transition-colors"
            />
            <button className="px-10 py-4 bg-secondary text-white font-bold uppercase tracking-widest hover:bg-primary transition-all">
              Join the Crew
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
