'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';

const AboutStory = () => {
  const timeline = [
    {
      year: '2015',
      title: 'The Beginning',
      description: 'Founded with a vision to democratize strategic consulting for growing businesses.'
    },
    {
      year: '2018',
      title: 'Expansion',
      description: 'Opened our second office and expanded our team to 20 consultants.'
    },
    {
      year: '2020',
      title: 'Digital Transformation',
      description: 'Launched our digital transformation practice and helped 100+ businesses pivot online.'
    },
    {
      year: '2023',
      title: 'Global Reach',
      description: 'Expanded to 50+ countries and became a recognized leader in business consulting.'
    },
    {
      year: '2025',
      title: 'Innovation Hub',
      description: 'Launched AI-powered consulting tools and expanded our service offerings.'
    }
  ];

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
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-zawaago-blue to-zawaago-purple">Journey</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            From a small startup to a global consulting powerhouse, our journey has been driven by one mission: helping businesses succeed.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 bg-gradient-to-b from-zawaago-blue to-zawaago-purple h-full" />

            {timeline.map((item, index) => (
              <motion.div
                key={index}
                className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-zawaago-blue to-zawaago-purple rounded-full border-4 border-background z-10" />

                {/* Content */}
                <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                  <Card className="p-6">
                    <div className="text-sm font-bold gradient-text mb-2">{item.year}</div>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutStory;