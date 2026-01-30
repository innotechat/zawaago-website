'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Building, Cpu, ShoppingBag, Heart, DollarSign, TrendingUp } from 'lucide-react';
import Link from 'next/link';

const IndustriesHero = () => {
  const industries = [
    {
      icon: <Cpu className="w-8 h-8" />,
      name: 'Technology',
      description: 'Digital transformation and innovation for tech companies'
    },
    {
      icon: <Building className="w-8 h-8" />,
      name: 'Manufacturing',
      description: 'Industry 4.0 and operational excellence'
    },
    {
      icon: <ShoppingBag className="w-8 h-8" />,
      name: 'Retail',
      description: 'Omnichannel strategies and customer experience'
    },
    {
      icon: <Heart className="w-8 h-8" />,
      name: 'Healthcare',
      description: 'Patient-centered care and operational efficiency'
    },
    {
      icon: <DollarSign className="w-8 h-8" />,
      name: 'Financial Services',
      description: 'Digital banking and risk management'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      name: 'Energy',
      description: 'Sustainable solutions and market expansion'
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
            <Building className="w-4 h-4 text-zawaago-blue mr-2" />
            <span className="text-sm font-medium text-zawaago-blue">Industry Expertise</span>
          </motion.div>
          
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Across Every
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-zawaago-blue to-zawaago-purple">
              Industry
            </span>
          </motion.h1>
          
          <motion.p
            className="text-lg sm:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Deep industry knowledge combined with cross-functional expertise to deliver transformative results for your business.
          </motion.p>
          
          {/* Industry Grid */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {industries.map((industry, index) => (
              <motion.div
                key={index}
                className="bg-background border rounded-2xl p-6 text-center group cursor-pointer"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                whileHover={{ y: -4, scale: 1.05 }}
              >
                <div className="w-16 h-16 bg-gradient-to-r from-zawaago-blue/10 to-zawaago-purple/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <div className="text-zawaago-blue">{industry.icon}</div>
                </div>
                <h3 className="text-xl font-bold mb-2">{industry.name}</h3>
                <p className="text-sm text-muted-foreground">{industry.description}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link href="#industries">
              <Button variant="gradient" size="xl">
                Explore Industries
              </Button>
            </Link>
            <Link href="/case-studies">
              <Button variant="outline" size="xl">
                View Industry Success Stories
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

export default IndustriesHero;