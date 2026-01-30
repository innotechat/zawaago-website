'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { industries } from '@/data';
import { Filter, TrendingUp, ArrowRight, Users, Target, Cpu, Building, ShoppingBag, Heart, DollarSign } from 'lucide-react';
import { cn } from '@/lib/utils';

const AllIndustries = () => {
  const [activeIndustry, setActiveIndustry] = useState<string | null>(null);

  const getIndustryIcon = (name: string) => {
    const icons: { [key: string]: React.ReactNode } = {
      'Technology': <Cpu className="w-8 h-8" />,
      'Manufacturing': <Building className="w-8 h-8" />,
      'Retail': <ShoppingBag className="w-8 h-8" />,
      'Healthcare': <Heart className="w-8 h-8" />,
      'Financial Services': <DollarSign className="w-8 h-8" />
    };
    return icons[name] || <Target className="w-8 h-8" />;
  };

  return (
    <section id="industries" className="py-20 lg:py-32 bg-secondary/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Industry <span className="text-transparent bg-clip-text bg-gradient-to-r from-zawaago-blue to-zawaago-purple">Specializations</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Tailored solutions that address unique challenges and opportunities in your specific industry.
          </p>
        </motion.div>

        {/* Featured Industries */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {industries.slice(0, 4).map((industry, index) => (
            <motion.div
              key={industry.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div 
                className="overflow-hidden group cursor-pointer hover:shadow-2xl transition-all duration-300"
                onClick={() => setActiveIndustry(activeIndustry === industry.id ? null : industry.id)}
              >
                <Card className="h-full">
                <div className="h-48 bg-gradient-to-br from-zawaago-blue/10 to-zawaago-purple/10 flex items-center justify-center relative">
                  <img
                    src={industry.image}
                    alt={industry.name}
                    className="absolute inset-0 w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      target.parentElement!.classList.add('fallback-bg');
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-zawaago-blue/20 to-zawaago-purple/20 z-10" />
                  <div className="relative z-20 hidden">
                    <div className="w-20 h-20 bg-gradient-to-r from-zawaago-blue to-zawaago-purple rounded-3xl flex items-center justify-center">
                      <div className="text-white">
                        {getIndustryIcon(industry.name)}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold">{industry.name}</h3>
                    <TrendingUp className="w-5 h-5 text-zawaago-blue" />
                  </div>

                  <p className="text-muted-foreground mb-6">{industry.description}</p>

                  {/* Services */}
                  <div className="mb-6">
                    <h4 className="font-semibold mb-3">Our Services</h4>
                    <div className="flex flex-wrap gap-2">
                      {industry.services.slice(0, 3).map((service, idx) => (
                        <span
                          key={idx}
                          className="text-xs px-3 py-1 bg-zawaago-blue/10 text-zawaago-blue rounded-full"
                        >
                          {service}
                        </span>
                      ))}
                      {industry.services.length > 3 && (
                        <span className="text-xs px-3 py-1 bg-muted text-muted-foreground rounded-full">
                          +{industry.services.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Case Studies Preview */}
                  {industry.caseStudies.length > 0 && (
                    <div className="flex items-center justify-between p-4 bg-zawaago-blue/5 rounded-lg mb-4">
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4 text-zawaago-blue" />
                        <span className="text-sm font-medium">{industry.caseStudies.length} Case Studies</span>
                      </div>
                      <Button variant="outline" size="sm">
                        View
                      </Button>
                    </div>
                  )}

                  <Button variant="outline" className="w-full group">
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </Card>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Industry Stats */}
        <motion.div
          className="grid md:grid-cols-3 gap-8 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Card className="p-8 text-center bg-gradient-to-br from-zawaago-blue/5 to-zawaago-purple/5 border-zawaago-blue/20">
            <div className="text-3xl font-bold gradient-text mb-2">15+</div>
            <div className="text-lg font-semibold mb-1">Industries Served</div>
            <p className="text-sm text-muted-foreground">
              Deep expertise across multiple sectors
            </p>
          </Card>

          <Card className="p-8 text-center">
            <div className="text-3xl font-bold gradient-text mb-2">50+</div>
            <div className="text-lg font-semibold mb-1">Countries</div>
            <p className="text-sm text-muted-foreground">
              Global reach with local insights
            </p>
          </Card>

          <Card className="p-8 text-center bg-gradient-to-br from-zawaago-blue/5 to-zawaago-purple/5 border-zawaago-blue/20">
            <div className="text-3xl font-bold gradient-text mb-2">200+</div>
            <div className="text-lg font-semibold mb-1">Industry Projects</div>
            <p className="text-sm text-muted-foreground">
              Proven track record of success
            </p>
          </Card>
        </motion.div>

        {/* Industry Insights */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <Card className="p-8 max-w-2xl mx-auto bg-gradient-to-r from-zawaago-blue/5 to-zawaago-purple/5 border-zawaago-blue/20">
            <h3 className="text-2xl font-bold mb-4">
              Don't See Your Industry?
            </h3>
            <p className="text-muted-foreground mb-6">
              We adapt our methodologies to serve businesses across all sectors. 
              Our cross-industry expertise allows us to bring fresh perspectives to any challenge.
            </p>
            <Button variant="gradient" size="xl">
              Discuss Your Industry
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default AllIndustries;