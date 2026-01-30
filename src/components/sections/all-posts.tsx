'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { blogPosts } from '@/data';
import { Filter, Calendar, Clock, ArrowRight, User } from 'lucide-react';
import { cn } from '@/lib/utils';

const AllPosts = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'Technology', 'Leadership', 'Operations', 'Growth', 'Innovation'];
  
  const filteredPosts = activeFilter === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeFilter);

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Technology': 'bg-blue-100 text-blue-800',
      'Leadership': 'bg-purple-100 text-purple-800',
      'Operations': 'bg-green-100 text-green-800',
      'Growth': 'bg-orange-100 text-orange-800',
      'Innovation': 'bg-pink-100 text-pink-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <section className="py-20 lg:py-32 bg-secondary/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Latest <span className="text-transparent bg-clip-text bg-gradient-to-r from-zawaago-blue to-zawaago-purple">Articles</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover actionable insights and expert analysis from our consulting team.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={cn(
                "px-6 py-2 rounded-full font-medium transition-all duration-300 border flex items-center space-x-2",
                activeFilter === category
                  ? "bg-gradient-to-r from-zawaago-blue to-zawaago-purple text-white border-transparent"
                  : "bg-background hover:bg-accent border-border"
              )}
            >
              <Filter className="w-4 h-4" />
              <span>{category}</span>
            </button>
          ))}
        </motion.div>

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden group cursor-pointer hover:shadow-2xl transition-all duration-300">
                {/* Featured Image */}
                <div className="h-48 bg-gradient-to-br from-zawaago-blue/10 to-zawaago-purple/10 flex items-center justify-center relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="absolute inset-0 w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      target.parentElement!.classList.add('fallback-bg');
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-zawaago-blue/20 to-zawaago-purple/20 z-10" />
                  <div className="relative z-20 hidden">
                    <div className="w-16 h-16 bg-gradient-to-r from-zawaago-blue to-zawaago-purple rounded-2xl flex items-center justify-center">
                      <span className="text-white text-2xl font-bold">
                        {post.title.split(' ')[0][0]}
                      </span>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 z-30">
                    <span className={cn("text-xs px-3 py-1 rounded-full font-medium", getCategoryColor(post.category))}>
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  {/* Post Meta */}
                  <div className="flex items-center justify-between mb-3 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-3">
                      <span className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                      <span className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold mb-3 group-hover:text-zawaago-blue transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-muted-foreground mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Author */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-gradient-to-r from-zawaago-blue to-zawaago-purple rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">
                          {post.author.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <span className="text-sm font-medium">{post.author}</span>
                    </div>
                  </div>

                  {/* Read More */}
                  <Button variant="outline" size="sm" className="w-full group">
                    Read Article
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-muted-foreground text-lg">
              No articles found in {activeFilter} category.
            </p>
          </motion.div>
        )}

        {/* Load More */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Button variant="gradient" size="xl">
            Load More Articles
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default AllPosts;