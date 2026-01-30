'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { teamMembers } from '@/data';
import { Linkedin, Mail } from 'lucide-react';
import Image from 'next/image';

const Team = () => {
  return (
    <section id="team" className="py-20 lg:py-32 bg-secondary/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Meet Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-zawaago-blue to-zawaago-purple">Expert Team</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Our diverse team brings together decades of experience from various industries and disciplines.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <Card key={member.id} delay={index * 0.1} className="p-6 text-center group">
              <div className="relative mb-6">
                <div className="w-32 h-32 mx-auto rounded-full overflow-hidden bg-gradient-to-br from-zawaago-blue/10 to-zawaago-purple/10">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={128}
                    height={128}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        parent.classList.add('fallback-avatar');
                        parent.innerHTML = `<div class="w-28 h-28 bg-gradient-to-br from-zawaago-blue to-zawaago-purple rounded-full flex items-center justify-center"><span class="text-white text-3xl font-bold">${member.name.split(' ').map(n => n[0]).join('')}</span></div>`;
                      }
                    }}
                  />
                </div>
                
                {/* Social Links */}
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 bg-background border rounded-full flex items-center justify-center hover:bg-zawaago-blue hover:text-white transition-colors"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  )}
                  <button className="w-8 h-8 bg-background border rounded-full flex items-center justify-center hover:bg-zawaago-blue hover:text-white transition-colors">
                    <Mail className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <h3 className="text-xl font-bold mb-1">{member.name}</h3>
              <div className="text-zawaago-blue font-medium mb-3">{member.role}</div>
              <p className="text-muted-foreground text-sm mb-4">{member.bio}</p>
              
              {/* Expertise */}
              <div className="flex flex-wrap gap-2 justify-center">
                {member.expertise.slice(0, 2).map((skill, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-2 py-1 bg-zawaago-blue/10 text-zawaago-blue rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="text-muted-foreground mb-6">
            Want to join our team of experts?
          </p>
          <Button variant="gradient" size="xl">
            View Career Opportunities
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Team;