import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { Calendar, User, ArrowLeft, Share2, MessageSquare } from "lucide-react";
import { blogPosts } from "../data/blogPosts";

export default function BlogPost() {
  const { id } = useParams();
  const post = blogPosts.find(p => p.id === Number(id));

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Article Not Found</h1>
          <Link to="/blog" className="text-primary hover:underline flex items-center justify-center gap-2">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-24 pb-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <Link to="/blog" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-primary transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Insights
          </Link>

          <div className="space-y-4">
            <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest rounded-full">
              {post.category}
            </span>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tighter">
              {post.title}
            </h1>
            <div className="flex items-center gap-6 text-xs text-gray-400 font-bold uppercase tracking-widest border-y border-gray-100 py-6">
              <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {post.date}</span>
              <span className="flex items-center gap-2"><User className="w-4 h-4" /> {post.author}</span>
              <div className="flex-grow" />
              <button className="hover:text-primary transition-colors"><Share2 className="w-4 h-4" /></button>
            </div>
          </div>

          <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src={post.image} 
              alt={post.title} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="prose prose-lg max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-p:text-gray-600 prose-p:leading-relaxed prose-strong:text-black">
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          </div>

          <div className="mt-16 pt-16 border-t border-gray-100">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8 p-8 bg-gray-50 rounded-3xl">
              <div>
                <h3 className="text-xl font-bold mb-2">Enjoyed this article?</h3>
                <p className="text-gray-500">Subscribe to our newsletter for more technical insights and performance tips.</p>
              </div>
              <div className="flex w-full md:w-auto gap-2">
                <input 
                  type="email" 
                  placeholder="your@email.com" 
                  className="flex-grow md:w-64 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-primary"
                />
                <button className="px-6 py-3 bg-black text-white font-bold rounded-xl hover:bg-primary transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-12">
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors">
                <MessageSquare className="w-4 h-4" /> 12 Comments
              </button>
            </div>
            <div className="flex gap-4">
              {blogPosts.filter(p => p.id !== post.id).slice(0, 2).map(related => (
                <Link 
                  key={related.id}
                  to={`/blog/${related.id}`}
                  className="hidden md:block group max-w-[200px]"
                >
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Next Article</p>
                  <p className="text-sm font-bold group-hover:text-primary transition-colors line-clamp-2">{related.title}</p>
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
