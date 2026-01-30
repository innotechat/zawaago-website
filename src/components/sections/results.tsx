'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { TrendingUp, Users, DollarSign, Award, Clock, Target } from 'lucide-react';

const Results = () => {
  const metrics = [
    {
      icon: <DollarSign className="w-8 h-8" />,
      value: "$50M+",
      label: "Revenue Generated",
      description: "Total revenue increase across all client projects"
    },
    {
      icon: <Users className="w-8 h-8" />,
      value: "500+",
      label: "Happy Clients",
      description: "Businesses transformed worldwide"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      value: "300%",
      label: "Average ROI",
      description: "Return on investment for our clients"
    },
    {
      icon: <Award className="w-8 h-8" />,
      value: "25",
      label: "Industry Awards",
      description: "Recognition for our work"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      value: "50%",
      label: "Time Savings",
      description: "Average reduction in process time"
    },
    {
      icon: <Target className="w-8 h-8" />,
      value: "98%",
      label: "Success Rate",
      description: "Projects achieving target outcomes"
    }
  ];

  const testimonials = [
    {
      quote: "Zawaago transformed our entire operational framework. We've seen a 45% increase in efficiency and couldn't be happier.",
      author: "Sarah Johnson",
      role: "CEO, Tech Innovate",
      result: "+45% Efficiency"
    },
    {
      quote: "Their strategic insights helped us enter 3 new markets within 6 months. Absolutely game-changing partnership.",
      author: "Michael Chen",
      role: "Founder, Global Retail",
      result: "+300% Revenue"
    },
    {
      quote: "The digital transformation project exceeded all expectations. Our customer satisfaction scores have never been higher.",
      author: "Emily Rodriguez",
      role: "CTO, Financial Services Inc",
      result: "+92% Satisfaction"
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
            Proven <span className="text-transparent bg-clip-text bg-gradient-to-r from-zawaago-blue to-zawaago-purple">Results</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Numbers don't lie. See the measurable impact we've made for businesses across industries.
          </p>
        </motion.div>

        {/* Metrics Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {metrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-8 text-center group hover:shadow-2xl transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-zawaago-blue/10 to-zawaago-purple/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <div className="text-zawaago-blue">{metric.icon}</div>
                </div>
                <div className="text-3xl font-bold gradient-text mb-2">{metric.value}</div>
                <div className="text-lg font-semibold mb-2">{metric.label}</div>
                <p className="text-sm text-muted-foreground">{metric.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl sm:text-3xl font-bold mb-4">
            What Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-zawaago-blue to-zawaago-purple">Clients Say</span>
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Real feedback from real clients who have achieved extraordinary results.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 + index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-8 relative group hover:shadow-2xl transition-all duration-300">
                <div className="absolute -top-4 left-8 w-8 h-8 bg-gradient-to-r from-zawaago-blue to-zawaago-purple rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">"</span>
                </div>
                
                <blockquote className="text-muted-foreground mb-6 italic leading-relaxed pt-4">
                  "{testimonial.quote}"
                </blockquote>
                
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">{testimonial.author}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold gradient-text">{testimonial.result}</div>
                    <div className="text-xs text-muted-foreground">Achievement</div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Results;