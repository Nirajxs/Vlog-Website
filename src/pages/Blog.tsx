import { motion } from "motion/react";
import { Calendar, User, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { blogPosts } from "../data/blogPosts";

export default function Blog() {
  return (
    <div className="min-h-screen bg-white pt-24 pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-6">AUTOMOBILE <span className="text-primary italic">INSIGHTS</span></h1>
            <p className="text-gray-500 text-lg">Deep dives into engineering, performance tips, and the latest news from the automotive world.</p>
          </div>
          <div className="flex gap-4">
            {["All", "Performance", "Maintenance", "Reviews"].map(cat => (
              <button key={cat} className="px-4 py-2 text-xs font-bold uppercase tracking-widest border border-gray-200 hover:border-primary transition-all">
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {blogPosts.map((post, i) => (
            <motion.article 
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl mb-6 shadow-sm">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white text-[10px] font-bold uppercase tracking-widest rounded-full shadow-sm">
                    {post.category}
                  </span>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                  <span className="flex items-center gap-1"><User className="w-3 h-3" /> {post.author}</span>
                </div>
                <h2 className="text-2xl font-bold group-hover:text-primary transition-colors leading-tight">
                  {post.title}
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
                <Link to={`/blog/${post.id}`} className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-secondary group-hover:text-primary transition-colors pt-2">
                  Read Full Article <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Ad Placeholder */}
        <div className="mt-24 p-12 bg-gray-50 border border-dashed border-gray-200 rounded-3xl text-center">
          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-300 mb-2 block">Advertisement</span>
          <div className="h-32 flex items-center justify-center text-gray-400 font-display italic text-2xl">
            AdSense Space Available
          </div>
        </div>
      </div>
    </div>
  );
}
