'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { caseStudies } from '@/data';
import { ArrowRight, TrendingUp, Users, Award } from 'lucide-react';
import Link from 'next/link';

const CaseStudies = () => {
  const featuredCaseStudies = caseStudies.slice(0, 3);

  const getIcon = (type: string) => {
    switch (type) {
      case 'revenue': return <TrendingUp className="w-5 h-5" />;
      case 'efficiency': return <Users className="w-5 h-5" />;
      case 'satisfaction': return <Award className="w-5 h-5" />;
      default: return <TrendingUp className="w-5 h-5" />;
    }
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
            Success <span className="text-transparent bg-clip-text bg-gradient-to-r from-zawaago-blue to-zawaago-purple">Stories</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover how we've helped businesses across industries achieve remarkable transformations and breakthrough results.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredCaseStudies.map((caseStudy, index) => (
            <Card key={caseStudy.id} delay={index * 0.1} className="overflow-hidden group cursor-pointer">
              <div className="h-48 bg-gradient-to-br from-zawaago-blue/10 to-zawaago-purple/10 flex items-center justify-center">
                <div className="w-16 h-16 bg-gradient-to-r from-zawaago-blue to-zawaago-purple rounded-2xl flex items-center justify-center">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="p-6">
                <div className="text-sm text-zawaago-blue font-medium mb-2">{caseStudy.industry}</div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-zawaago-blue transition-colors">
                  {caseStudy.title}
                </h3>
                <p className="text-muted-foreground mb-4 line-clamp-2">
                  {caseStudy.challenge}
                </p>
                
                {/* Key Results */}
                <div className="grid grid-cols-3 gap-4 mb-4">
                  {Object.entries(caseStudy.metrics).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="text-xl font-bold gradient-text">{value}</div>
                      <div className="text-xs text-muted-foreground capitalize">{key}</div>
                    </div>
                  ))}
                </div>

                <Link href={`/case-studies/${caseStudy.id}`}>
                  <Button variant="outline" size="sm" className="w-full group">
                    View Case Study
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Link href="/case-studies">
            <Button variant="gradient" size="xl">
              Explore All Success Stories
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default CaseStudies;