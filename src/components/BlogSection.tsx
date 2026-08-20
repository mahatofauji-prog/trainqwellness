import React from 'react';
import { motion } from 'motion/react';
import { Clock, User, ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/trainiqData';
import { BlogPost } from '../types';

interface BlogSectionProps {
  onReadPost: (post: BlogPost) => void;
}

export const BlogSection: React.FC<BlogSectionProps> = ({ onReadPost }) => {
  return (
    <section id="articles" className="py-20 md:py-28 bg-zinc-950 relative border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full w-fit mx-auto">
            <span className="w-2 h-2 bg-lime-400 rounded-full animate-pulse" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-300">Fitness Knowledge &amp; Guides</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight uppercase text-white">
            Expert Insights from <span className="text-lime-400">Coach Deepak</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Evidence-based fitness education to help you avoid common gym traps and build sustainable training habits.
          </p>
        </div>

        {/* 3 Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post, idx) => {
            return (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden hover:border-lime-400/50 transition-all group flex flex-col justify-between shadow-xl cursor-pointer"
                onClick={() => onReadPost(post)}
              >
                {/* Thumbnail Header */}
                <div>
                  <div className="relative h-48 w-full overflow-hidden bg-zinc-950">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
                    
                    <div className="absolute top-3 left-3 bg-zinc-950/90 backdrop-blur-md px-3 py-1 rounded text-[10px] uppercase font-bold tracking-widest text-lime-400 border border-zinc-800">
                      {post.category}
                    </div>

                    <div className="absolute bottom-3 right-3 bg-zinc-950/90 backdrop-blur-md px-2.5 py-0.5 rounded text-[10px] uppercase font-mono text-zinc-300 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-lime-400" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-xs text-zinc-400">
                      <User className="w-3.5 h-3.5 text-lime-400" />
                      <span>{post.author}</span>
                      <span>•</span>
                      <span>{post.date}</span>
                    </div>

                    <h3 className="font-display font-black text-base uppercase tracking-tight text-white group-hover:text-lime-400 transition-colors leading-snug line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="text-zinc-400 text-xs leading-relaxed line-clamp-3">
                      {post.snippet}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <div className="pt-4 border-t border-zinc-850 flex items-center justify-between text-xs font-black uppercase tracking-wider text-lime-400 group-hover:text-white transition-colors">
                    <span>Read Full Article</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
};
