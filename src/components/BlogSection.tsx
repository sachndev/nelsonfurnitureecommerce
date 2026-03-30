import React from 'react';
import { BLOG_POSTS } from '../constants';
import { Calendar, User } from 'lucide-react';

export default function BlogSection() {
  return (
    <section className="section-padding bg-light">
      <div className="container text-center">
        <h2 className="text-4xl mb-4">Latest Post From Blog</h2>
        <div className="w-16 h-1 bg-primary mx-auto mb-12" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <div key={post.id} className="bg-white text-left group">
              <div className="overflow-hidden aspect-video">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-muted mb-4">
                  <span className="flex items-center gap-1">
                    <Calendar size={14} className="text-primary" /> {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <User size={14} className="text-primary" /> By {post.author}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-4 hover:text-primary transition-colors cursor-pointer line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-muted text-sm mb-6 line-clamp-3">
                  {post.excerpt}
                </p>
                <a 
                  href="#" 
                  className="text-sm font-bold text-dark hover:text-primary transition-colors border-b-2 border-transparent hover:border-primary pb-1"
                >
                  READ MORE
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
