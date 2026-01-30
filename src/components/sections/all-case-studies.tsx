'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { caseStudies } from '@/data';
import { Filter, TrendingUp, ArrowRight, Calendar, Building } from 'lucide-react';
import { cn } from '@/lib/utils';

const AllCaseStudies = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const industries = ['All', 'Technology', 'Manufacturing', 'Retail', 'Healthcare', 'Financial Services'];
  
  const filteredCaseStudies = activeFilter === 'All' 
    ? caseStudies 
    : caseStudies.filter(study => study.industry === activeFilter);

  return (
    <section id="case-studies" className="py-20 lg:py-32 bg-secondary/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-zawaago-blue to-zawaago-purple">Case Studies</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our portfolio of successful transformations across various industries.
          </p>
        </motion.div>

        {/* Industry Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {industries.map((industry) => (
            <button
              key={industry}
              onClick={() => setActiveFilter(industry)}
              className={cn(
                "px-6 py-2 rounded-full font-medium transition-all duration-300 border flex items-center space-x-2",
                activeFilter === industry
                  ? "bg-gradient-to-r from-zawaago-blue to-zawaago-purple text-white border-transparent"
                  : "bg-background hover:bg-accent border-border"
              )}
            >
              <Filter className="w-4 h-4" />
              <span>{industry}</span>
            </button>
          ))}
        </motion.div>

        {/* Case Studies Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCaseStudies.map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden group cursor-pointer hover:shadow-2xl transition-all duration-300">
                {/* Hero Image */}
                <div className="h-48 bg-gradient-to-br from-zawaago-blue/10 to-zawaago-purple/10 flex items-center justify-center relative overflow-hidden">
                  <img
                    src={study.image}
                    alt={study.title}
                    className="absolute inset-0 w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      target.parentElement!.classList.add('fallback-bg');
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-zawaago-blue/20 to-zawaago-purple/20 z-10" />
                  <div className="relative z-20 hidden">
                    <Building className="w-16 h-16 text-zawaago-blue" />
                  </div>
                  <div className="absolute top-4 right-4 bg-background/90 backdrop-blur px-3 py-1 rounded-full z-30">
                    <span className="text-xs font-medium">{study.industry}</span>
                  </div>
                </div>

                <div className="p-6">
                  {/* Client Info */}
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold mb-1 group-hover:text-zawaago-blue transition-colors">
                        {study.title}
                      </h3>
                      <p className="text-sm text-muted-foreground flex items-center">
                        <Building className="w-4 h-4 mr-1" />
                        {study.client}
                      </p>
                    </div>
                    <div className="text-zawaago-blue">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Challenge */}
                  <p className="text-muted-foreground mb-4 line-clamp-2">
                    {study.challenge}
                  </p>

                  {/* Key Results */}
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {Object.entries(study.metrics).map(([key, value]) => (
                      <div key={key} className="text-center">
                        <div className="text-lg font-bold gradient-text">{value}</div>
                        <div className="text-xs text-muted-foreground capitalize">{key}</div>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {study.results.slice(0, 2).map((result, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-2 py-1 bg-zawaago-blue/10 text-zawaago-blue rounded-full"
                      >
                        {result.split(' ')[0]} {result.split(' ')[1]}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <Button variant="outline" size="sm" className="w-full group">
                    Read Full Story
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredCaseStudies.length === 0 && (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-muted-foreground text-lg">
              No case studies found in {activeFilter} industry.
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
            Load More Case Studies
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default AllCaseStudies;