'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { services } from '@/data';
import { CheckCircle, ArrowRight, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';

const AllServices = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Strategy', 'Operations', 'Technology', 'People', 'Finance', 'Growth'];
  
  const filteredServices = activeCategory === 'All' 
    ? services 
    : services.filter(service => service.category === activeCategory);

  const getServiceIcon = (iconName: string) => {
    // Simple icon mapping - you can expand this with actual icons
    return <CheckCircle className="w-6 h-6" />;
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
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-zawaago-blue to-zawaago-purple">Services</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover how our comprehensive services can transform your business operations and drive sustainable growth.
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
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-6 py-2 rounded-full font-medium transition-all duration-300 border",
                activeCategory === category
                  ? "bg-gradient-to-r from-zawaago-blue to-zawaago-purple text-white border-transparent"
                  : "bg-background hover:bg-accent border-border"
              )}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, index) => (
            <div
              key={service.id}
              className="p-8 group cursor-pointer"
              id={service.id}
            >
              <Card className="h-full">
              <div className="w-16 h-16 bg-gradient-to-r from-zawaago-blue/10 to-zawaago-purple/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <div className="text-zawaago-blue">
                  {getServiceIcon(service.icon)}
                </div>
              </div>
              
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold">{service.title}</h3>
                <span className="text-sm px-3 py-1 bg-zawaago-blue/10 text-zawaago-blue rounded-full">
                  {service.category}
                </span>
              </div>
              
              <p className="text-muted-foreground mb-6">{service.description}</p>
              
              <ul className="space-y-3 mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-zawaago-blue mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button variant="outline" className="w-full group">
                Learn More
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Card>
            </div>
          ))}
        </div>

        {filteredServices.length === 0 && (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-muted-foreground text-lg">
              No services found in {activeCategory} category.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default AllServices;