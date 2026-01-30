'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { BookOpen, TrendingUp, Lightbulb } from 'lucide-react';

const BlogHero = () => {
  const featuredTopics = [
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Growth Strategies',
      count: '12 Articles'
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: 'Innovation',
      count: '8 Articles'
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: 'Best Practices',
      count: '15 Articles'
    }
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-purple/5" />
      <div className="absolute inset-0 bg-[url('/images/pattern.svg')] opacity-5" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-zawaago-blue/10 to-zawaago-purple/10 border border-zawaago-blue/20 rounded-full mb-6"
          >
            <BookOpen className="w-4 h-4 text-zawaago-blue mr-2" />
            <span className="text-sm font-medium text-zawaago-blue">Thought Leadership</span>
          </motion.div>
          
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Insights &
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-zawaago-blue to-zawaago-purple">
              Expert Analysis
            </span>
          </motion.h1>
          
          <motion.p
            className="text-lg sm:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Stay ahead with cutting-edge insights, industry trends, and expert advice from our consulting team.
          </motion.p>
          
          {/* Featured Topics */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {featuredTopics.map((topic, index) => (
              <motion.div
                key={index}
                className="bg-background border rounded-2xl p-6 text-center group cursor-pointer"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                whileHover={{ y: -4, scale: 1.05 }}
              >
                <div className="w-12 h-12 bg-gradient-to-r from-zawaago-blue/10 to-zawaago-purple/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <div className="text-zawaago-blue">{topic.icon}</div>
                </div>
                <h3 className="font-semibold mb-1">{topic.title}</h3>
                <p className="text-sm text-muted-foreground">{topic.count}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button variant="gradient" size="xl">
              Explore Articles
            </Button>
            <Button variant="outline" size="xl">
              Subscribe to Newsletter
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Gradient Overlay at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default BlogHero;