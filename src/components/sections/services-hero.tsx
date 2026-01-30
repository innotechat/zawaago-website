'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Target, Zap, Users, TrendingUp } from 'lucide-react';
import Link from 'next/link';

const ServicesHero = () => {
  const serviceCategories = [
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Strategy',
      count: '3 Services'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Operations',
      count: '4 Services'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Technology',
      count: '2 Services'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Growth',
      count: '3 Services'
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
            <span className="text-sm font-medium text-zawaago-blue">Our Expertise</span>
          </motion.div>
          
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Comprehensive
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-zawaago-blue to-zawaago-purple">
              Consulting Services
            </span>
          </motion.h1>
          
          <motion.p
            className="text-lg sm:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            From strategic planning to digital transformation, we offer end-to-end solutions to accelerate your business growth and operational excellence.
          </motion.p>
          
          {/* Service Categories */}
          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {serviceCategories.map((category, index) => (
              <motion.div
                key={index}
                className="bg-background border rounded-2xl p-6 text-center group cursor-pointer"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                whileHover={{ y: -4, scale: 1.05 }}
              >
                <div className="w-16 h-16 bg-gradient-to-r from-zawaago-blue/10 to-zawaago-purple/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <div className="text-zawaago-blue">{category.icon}</div>
                </div>
                <h3 className="text-lg font-bold mb-1">{category.title}</h3>
                <p className="text-sm text-muted-foreground">{category.count}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link href="/contact">
              <Button variant="gradient" size="xl">
                Get Custom Solution
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Gradient Overlay at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default ServicesHero;