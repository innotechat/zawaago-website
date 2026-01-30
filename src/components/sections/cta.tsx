'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Mail, Phone, Calendar, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const CTA = () => {
  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-zawaago-blue to-zawaago-purple p-1"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="relative bg-background rounded-3xl p-8 lg:p-16">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-gradient-to-r from-zawaago-blue/5 to-zawaago-purple/5 rounded-3xl" />
            
            <div className="relative grid lg:grid-cols-2 gap-12 items-center">
              {/* Content */}
              <div>
                <motion.h2
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  Ready to Transform
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-zawaago-blue to-zawaago-purple">
                    Your Business?
                  </span>
                </motion.h2>
                
                <motion.p
                  className="text-lg text-muted-foreground mb-8"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  Take the first step towards sustainable growth and operational excellence. Schedule your free consultation today.
                </motion.p>

                <motion.div
                  className="flex flex-col sm:flex-row gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  <Link href="/contact">
                    <Button variant="gradient" size="xl" className="group">
                      Schedule Consultation
                      <Calendar className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                  <Button variant="outline" size="xl">
                    <Mail className="mr-2 w-5 h-5" />
                    info@zawaago.com
                  </Button>
                </motion.div>

                {/* Contact Info */}
                <motion.div
                  className="mt-8 flex flex-wrap gap-6"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  viewport={{ once: true }}
                >
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Phone className="w-5 h-5 text-zawaago-blue" />
                    <span>+91 85338 99999</span>
                  </div>
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Mail className="w-5 h-5 text-zawaago-blue" />
                    <span>24/7 Support</span>
                  </div>
                </motion.div>
              </div>

              {/* Visual Element */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="bg-gradient-to-br from-zawaago-blue/10 to-zawaago-purple/10 rounded-2xl p-8">
                  <div className="grid grid-cols-2 gap-6">
                    {[
                      { label: 'Free Consultation', value: '30 Min' },
                      { label: 'Response Time', value: '< 2 Hours' },
                      { label: 'Success Rate', value: '98%' },
                      { label: 'Client Satisfaction', value: '4.9/5' }
                    ].map((item, index) => (
                      <motion.div
                        key={index}
                        className="text-center"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <div className="text-2xl font-bold gradient-text">{item.value}</div>
                        <div className="text-sm text-muted-foreground">{item.label}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;