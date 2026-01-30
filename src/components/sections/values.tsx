'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Target, Users, Award, Zap, Globe, Heart } from 'lucide-react';

const Values = () => {
  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Excellence',
      description: 'We strive for excellence in everything we do, delivering results that exceed expectations.'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Partnership',
      description: 'We work alongside our clients as true partners, invested in their success as much as they are.'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Integrity',
      description: 'We operate with complete transparency and honesty, building trust through our actions.'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Innovation',
      description: 'We embrace cutting-edge solutions and creative thinking to solve complex challenges.'
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Global Perspective',
      description: 'We bring worldwide experience and insights to every client engagement.'
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Passion',
      description: 'We are passionate about helping businesses achieve their full potential.'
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
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-zawaago-blue to-zawaago-purple">Values</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            These core values guide everything we do and define who we are as a company.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <Card key={index} delay={index * 0.1} className="p-8 text-center group">
              <div className="w-16 h-16 bg-gradient-to-r from-zawaago-blue/10 to-zawaago-purple/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <div className="text-zawaago-blue">{value.icon}</div>
              </div>
              <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
              <p className="text-muted-foreground">{value.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Values;