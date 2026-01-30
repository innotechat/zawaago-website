'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Mail, Phone, Calendar, MapPin } from 'lucide-react';

const ContactHero = () => {
  const contactMethods = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email Us',
      value: 'info@zawaago.com',
      description: 'Get a response within 24 hours',
      action: 'Send Email'
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Call Us',
      value: '+91 85338 99999',
      description: 'Mon-Fri 11AM-5PM IST',
      action: 'Call Now'
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      title: 'Schedule Consultation',
      value: '30 Minutes',
      description: 'Free initial consultation',
      action: 'Book Meeting'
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
            <Mail className="w-4 h-4 text-zawaago-blue mr-2" />
            <span className="text-sm font-medium text-zawaago-blue">Get In Touch</span>
          </motion.div>
          
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Let's Start Your
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-zawaago-blue to-zawaago-purple">
              Transformation
            </span>
          </motion.h1>
          
          <motion.p
            className="text-lg sm:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Ready to take your business to the next level? Our expert consultants are here to help you achieve your goals.
          </motion.p>
          
          {/* Contact Methods */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {contactMethods.map((method, index) => (
              <motion.div
                key={index}
                className="bg-background border rounded-2xl p-6 text-center group cursor-pointer"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                whileHover={{ y: -4, scale: 1.05 }}
              >
                <div className="w-16 h-16 bg-gradient-to-r from-zawaago-blue/10 to-zawaago-purple/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <div className="text-zawaago-blue">{method.icon}</div>
                </div>
                <h3 className="text-lg font-semibold mb-1">{method.title}</h3>
                <div className="text-zawaago-blue font-bold mb-1">{method.value}</div>
                <p className="text-sm text-muted-foreground mb-4">{method.description}</p>
                <Button variant="outline" size="sm" className="w-full">
                  {method.action}
                </Button>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button variant="gradient" size="xl">
              Start Your Project
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Gradient Overlay at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default ContactHero;