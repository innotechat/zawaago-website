'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Search, Compass, Target, Zap, CheckCircle, ArrowRight } from 'lucide-react';

const Process = () => {
  const steps = [
    {
      icon: <Search className="w-8 h-8" />,
      title: 'Discovery',
      description: 'We dive deep into your business challenges, goals, and opportunities through comprehensive analysis.',
      details: ['Business analysis', 'Stakeholder interviews', 'Market research', 'Competitive assessment']
    },
    {
      icon: <Compass className="w-8 h-8" />,
      title: 'Strategy',
      description: 'We develop tailored strategies that align with your vision and drive measurable results.',
      details: ['Strategic planning', 'Roadmap development', 'Resource allocation', 'Risk assessment']
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Implementation',
      description: 'We execute the plan with precision, ensuring smooth integration and minimal disruption.',
      details: ['Project management', 'Change management', 'Team training', 'Quality assurance']
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Optimization',
      description: 'We continuously refine and optimize to ensure sustainable success and growth.',
      details: ['Performance monitoring', 'Data analysis', 'Continuous improvement', 'Results measurement']
    }
  ];

  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-zawaago-blue to-zawaago-purple">Process</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            A proven methodology that delivers consistent results and drives transformative change.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-8 group hover:shadow-2xl transition-all duration-300">
                <div className="flex items-start space-x-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-zawaago-blue/10 to-zawaago-purple/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <div className="text-zawaago-blue">{step.icon}</div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <h3 className="text-2xl font-bold">{step.title}</h3>
                      <div className="flex space-x-1">
                        {[1, 2, 3, 4].map((num) => (
                          <div
                            key={num}
                            className={`w-2 h-2 rounded-full ${
                              num <= index + 1 ? 'bg-zawaago-blue' : 'bg-muted'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground mb-4">{step.description}</p>
                    
                    <ul className="space-y-2">
                      {step.details.map((detail, idx) => (
                        <li key={idx} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-zawaago-blue flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <motion.div
          className="relative max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-2">Timeline to Success</h3>
            <p className="text-muted-foreground">Typical project duration from start to completion</p>
          </div>
          
          <div className="relative">
            <div className="absolute left-0 right-0 top-8 h-1 bg-gradient-to-r from-zawaago-blue to-zawaago-purple" />
            
            <div className="grid grid-cols-4 gap-4">
              {['Week 1-2', 'Week 3-4', 'Week 5-8', 'Week 9-12'].map((timeline, index) => (
                <div key={index} className="text-center">
                  <div className="relative">
                    <div className="w-16 h-16 bg-gradient-to-r from-zawaago-blue to-zawaago-purple rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-white font-bold">{index + 1}</span>
                    </div>
                    <p className="text-sm font-medium">{timeline}</p>
                    <p className="text-xs text-muted-foreground">{steps[index].title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <Card className="p-8 max-w-2xl mx-auto bg-gradient-to-r from-zawaago-blue/5 to-zawaago-purple/5 border-zawaago-blue/20">
            <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
            <p className="text-muted-foreground mb-6">
              Let's discuss your challenges and explore how we can help you achieve your goals.
            </p>
            <button className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-zawaago-blue to-zawaago-purple text-white rounded-xl font-medium hover:shadow-xl transition-all duration-300">
              Start Your Project
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Process;