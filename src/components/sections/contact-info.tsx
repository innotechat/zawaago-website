'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { MapPin, Mail, Phone, Clock, Globe } from 'lucide-react';

const ContactInfo = () => {
  const offices = [
    {
      city: 'Mumbai',
      address: '123 Business Park, Andheri East, Mumbai 400069',
      phone: '+91 85338 99999',
      email: 'mumbai@zawaago.com'
    },
    {
      city: 'Delhi',
      address: '456 Tech Hub, Connaught Place, Delhi 110001',
      phone: '+91 85338 99999',
      email: 'delhi@zawaago.com'
    },
    {
      city: 'Bangalore',
      address: '789 Innovation Center, Whitefield, Bangalore 560066',
      phone: '+91 85338 99999',
      email: 'bangalore@zawaago.com'
    },
    {
      city: 'Hyderabad',
      address: '321 Cyber Tower, HITEC City, Hyderabad 500081',
      phone: '+91 85338 99999',
      email: 'hyderabad@zawaago.com'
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
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-zawaago-blue to-zawaago-purple">Offices</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Visit us at one of our global offices or connect with our team remotely.
          </p>
        </motion.div>

        {/* Interactive Map Placeholder */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Card className="h-96 bg-gradient-to-br from-zawaago-blue/5 to-zawaago-purple/5 border-zawaago-blue/20 flex items-center justify-center">
            <div className="text-center">
              <Globe className="w-16 h-16 text-zawaago-blue mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">Global Presence</h3>
              <p className="text-muted-foreground max-w-md">
                We serve clients across 50+ countries with dedicated teams in major business hubs.
              </p>
            </div>
          </Card>
        </motion.div>

        {/* Office Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {offices.map((office, index) => (
            <motion.div
              key={office.city}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 text-center hover:shadow-2xl transition-all duration-300 group">
                <div className="w-12 h-12 bg-gradient-to-r from-zawaago-blue/10 to-zawaago-purple/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <MapPin className="w-6 h-6 text-zawaago-blue" />
                </div>
                <h3 className="text-xl font-bold mb-3">{office.city}</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-center space-x-2">
                    <MapPin className="w-4 h-4 text-zawaago-blue flex-shrink-0" />
                    <span className="text-muted-foreground">{office.address}</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <Phone className="w-4 h-4 text-zawaago-blue flex-shrink-0" />
                    <span className="text-zawaago-blue">{office.phone}</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <Mail className="w-4 h-4 text-zawaago-blue flex-shrink-0" />
                    <span className="text-zawaago-blue">{office.email}</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* General Info */}
        <motion.div
          className="grid md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          viewport={{ once: true }}
        >
          <Card className="p-6 text-center bg-gradient-to-br from-zawaago-blue/5 to-zawaago-purple/5 border-zawaago-blue/20">
            <Clock className="w-12 h-12 text-zawaago-blue mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Business Hours</h3>
            <div className="space-y-2 text-sm">
              <div>Monday - Friday: 11:00 AM - 5:00 PM IST</div>
              <div>Saturday: 11:00 AM - 3:00 PM IST</div>
              <div>Sunday: Closed</div>
            </div>
          </Card>

          <Card className="p-6 text-center">
            <Mail className="w-12 h-12 text-zawaago-blue mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Email Support</h3>
            <div className="space-y-2">
              <div className="font-semibold">info@zawaago.com</div>
              <div className="text-sm text-muted-foreground">Response within 24 hours</div>
              <div className="font-semibold">support@zawaago.com</div>
              <div className="text-sm text-muted-foreground">Technical support</div>
            </div>
          </Card>

          <Card className="p-6 text-center bg-gradient-to-br from-zawaago-blue/5 to-zawaago-purple/5 border-zawaago-blue/20">
            <Phone className="w-12 h-12 text-zawaago-blue mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Phone Support</h3>
            <div className="space-y-2">
              <div className="font-semibold">+91 85338 99999</div>
              <div className="text-sm text-muted-foreground">Main line</div>
              <div className="font-semibold">+91 85338 99999</div>
              <div className="text-sm text-muted-foreground">24/7 Emergency</div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactInfo;