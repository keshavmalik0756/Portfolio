"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  Github,
  Linkedin,
  Send,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Loader2,
  Twitter,
  Phone,
  ExternalLink
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { contactData } from '../data/index';
import { MagneticButton } from './ui/MagneticButton';
import { fadeIn, slideUp, staggerContainer, slideLeft, slideRight } from '../animations/variants';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [formState, setFormState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [submittedName, setSubmittedName] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const progress = [formData.name, formData.email, formData.subject, formData.message].filter(Boolean).length * 25;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors: any = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.includes("@")) newErrors.email = "Valid email required";
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message cannot be empty";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setFormState('sending');
    const nameToStore = formData.name;

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#22d3ee', '#3b82f6', '#a855f7'],
          ticks: 200
        });
        setSubmittedName(nameToStore);
        setFormState('sent');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setFormState('error');
      }
    } catch (error) {
      console.error("Submission error:", error);
      setFormState('error');
    }
  };

  const socialIcons: Record<string, any> = {
    Github: Github,
    Linkedin: Linkedin,
    Mail: Mail,
  };

  return (
    <section id="contact" className="relative py-32 overflow-hidden bg-black/20 light:bg-white transition-colors duration-500">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-blue-600/10 light:bg-sky-400/10 rounded-full blur-[120px] pointer-events-none transition-all duration-1000" />
        <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-cyan-600/10 light:bg-emerald-400/5 rounded-full blur-[120px] pointer-events-none transition-all duration-1000" />
      </div>

      <div className="container px-4 mx-auto max-w-7xl relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid lg:grid-cols-2 gap-16 items-start"
        >
          {/* Left Column: Context & Socials */}
          <motion.div variants={slideLeft} className="space-y-12">
            <div className="space-y-6">
              <motion.div variants={fadeIn} className="inline-block mb-6">
                <span className="px-5 py-2 rounded-full border border-white/10 light:border-black/10 bg-white/5 light:bg-black/5 text-sm font-semibold tracking-widest text-blue-400 light:text-sky-600 backdrop-blur-md uppercase shadow-lg shadow-blue-500/10 light:shadow-none transition-colors">
                  {contactData.badge}
                </span>
              </motion.div>

              <motion.h2
                variants={slideUp}
                className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1]"
              >
                <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-sky-500 light:from-blue-600 light:via-blue-500 light:to-sky-600 bg-clip-text text-transparent">
                  Let’s Build Something
                </span> <br />
                <span className="bg-gradient-to-r from-sky-500 via-blue-500 to-cyan-500 light:from-sky-500 light:via-blue-500 light:to-cyan-500 bg-clip-text text-transparent italic transition-colors">
                  Impactful Together
                </span>
              </motion.h2>

              <motion.p
                variants={slideUp}
                className="text-xl text-gray-400 light:text-gray-600 max-w-md leading-relaxed"
              >
                Have an idea, project, or opportunity? <br />
                I’m always open to building meaningful and high-impact products.
              </motion.p>

              <motion.div
                variants={fadeIn}
                className="flex items-center gap-2 text-sm text-green-400 font-medium pt-2"
              >
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.5)]" />
                Available for opportunities
              </motion.div>
            </div>

            {/* Contact Details */}
            <div className="space-y-6">
              <motion.div
                variants={fadeIn}
                whileHover={{ x: 6 }}
                className="flex items-center gap-6 group cursor-pointer"
              >
                <div className="w-14 h-14 rounded-2xl bg-white/5 light:bg-blue-50 border border-white/10 light:border-blue-100 flex items-center justify-center group-hover:bg-blue-500/10 light:group-hover:bg-blue-100 transition-all duration-500">
                  <Mail className="w-6 h-6 text-blue-400 light:text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-widest mb-1">Email Me</p>
                  <p className="text-lg text-white light:text-black font-medium">{contactData.email}</p>
                </div>
              </motion.div>

              <motion.div
                variants={fadeIn}
                whileHover={{ x: 6 }}
                className="flex items-center gap-6 group cursor-pointer"
              >
                <div className="w-14 h-14 rounded-2xl bg-white/5 light:bg-cyan-50 border border-white/10 light:border-cyan-100 flex items-center justify-center group-hover:bg-cyan-500/10 light:group-hover:bg-cyan-100 transition-all duration-500">
                  <MapPin className="w-6 h-6 text-cyan-400 light:text-cyan-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-widest mb-1">Location</p>
                  <p className="text-lg text-white light:text-black font-medium">{contactData.location}</p>
                </div>
              </motion.div>
            </div>

            {/* Social Links */}
            <div className="pt-8">
              <p className="text-sm text-gray-500 uppercase tracking-widest mb-6">Connect Everywhere</p>
              <div className="flex gap-4">
                {contactData.socials.filter(s => s.name !== "Email").map((social) => {
                  const Icon = socialIcons[social.icon];
                  if (!Icon) return null;
                  return (
                    <MagneticButton key={social.name}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative w-12 h-12 rounded-xl bg-white/5 light:bg-gray-100 border border-white/10 light:border-gray-200 flex items-center justify-center text-gray-400 light:text-gray-500 hover:text-cyan-400 light:hover:text-blue-600 hover:border-cyan-400/40 light:hover:border-blue-300 transition-all duration-300 shadow-sm"
                      >
                        <Icon className="w-5 h-5" />
                        <span className="absolute -top-10 scale-0 group-hover:scale-100 transition-all duration-200 pointer-events-none px-3 py-1.5 rounded-lg bg-white light:bg-black text-black light:text-white text-[10px] font-bold uppercase tracking-tighter whitespace-nowrap shadow-xl">
                          {social.name}
                          <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-white light:border-t-black" />
                        </span>
                      </a>
                    </MagneticButton>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Glass Form */}
          <motion.div
            variants={slideRight}
            className="relative"
          >
            {/* Form Glow Background */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-blue-500/10 via-sky-500/10 to-cyan-500/10 rounded-[2.5rem] blur-2xl opacity-50 light:opacity-30 transition-all" />

            <div className="glass p-8 md:p-12 rounded-[2.5rem] border-white/10 light:bg-white/80 light:border-blue-100 light:shadow-[0_20px_50px_rgba(0,0,0,0.05)] relative z-10 glow-blue">
              {formState === 'sent' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-20 text-center space-y-6"
                >
                  <div className="w-20 h-20 bg-green-500/20 border border-green-500/30 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-green-500/20">
                    <Send className="w-10 h-10 text-green-400" />
                  </div>
                  <h3 className="text-3xl font-bold text-white light:text-black transition-colors">Message Sent!</h3>
                  <p className="text-gray-400 light:text-gray-600 leading-relaxed transition-colors">
                    Thanks <span className="text-cyan-400 light:text-blue-600 font-bold">{submittedName}</span>, <br />
                    I usually reply within <span className="text-white light:text-black font-semibold underline decoration-cyan-400/30 transition-colors">24 hours</span>.
                  </p>
                  <button
                    onClick={() => setFormState('idle')}
                    className="mt-8 text-blue-400 hover:text-blue-300 font-medium flex items-center gap-2 mx-auto"
                  >
                    Send another message <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    {/* Name Input */}
                    <div
                      className="space-y-1 group relative input-glow-group"
                      onMouseMove={handleMouseMove}
                    >
                      <div className="relative">
                        <input
                          required
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          autoComplete="off"
                          className="peer w-full bg-transparent border-b border-white/10 light:border-black/5 py-3 text-white light:text-black focus:outline-none focus:border-cyan-400/50 light:focus:border-blue-600/50 transition-all text-lg placeholder-transparent"
                          placeholder="Name"
                        />
                        <label className="absolute left-0 top-3 text-gray-500 light:text-gray-400 text-sm transition-all cursor-text
                          peer-focus:-top-4 peer-focus:text-xs peer-focus:text-cyan-400 light:peer-focus:text-blue-600
                          peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-cyan-400 light:peer-[:not(:placeholder-shown)]:text-blue-600">
                          Name
                        </label>
                        <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-cyan-400 light:bg-blue-600 peer-focus:w-full transition-all duration-500" />
                      </div>
                      {errors.name && <p className="text-red-400 text-xs mt-1 animate-fadeIn">{errors.name}</p>}
                    </div>

                    {/* Email Input */}
                    <div
                      className="space-y-1 group relative input-glow-group"
                      onMouseMove={handleMouseMove}
                    >
                      <div className="relative">
                        <input
                          required
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          autoComplete="off"
                          className="peer w-full bg-transparent border-b border-white/10 light:border-black/5 py-3 text-white light:text-black focus:outline-none focus:border-cyan-400/50 light:focus:border-blue-600/50 transition-all text-lg placeholder-transparent"
                          placeholder="Email"
                        />
                        <label className="absolute left-0 top-3 text-gray-500 light:text-gray-400 text-sm transition-all cursor-text
                          peer-focus:-top-4 peer-focus:text-xs peer-focus:text-cyan-400 light:peer-focus:text-blue-600
                          peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-cyan-400 light:peer-[:not(:placeholder-shown)]:text-blue-600">
                          Email
                        </label>
                        <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-cyan-400 light:bg-blue-600 peer-focus:w-full transition-all duration-500" />
                      </div>
                      {errors.email && <p className="text-red-400 text-xs mt-1 animate-fadeIn">{errors.email}</p>}
                    </div>
                  </div>

                  {/* Subject Input */}
                  <div
                    className="space-y-1 group relative input-glow-group"
                    onMouseMove={handleMouseMove}
                  >
                    <div className="relative">
                      <input
                        required
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        autoComplete="off"
                        className="peer w-full bg-transparent border-b border-white/10 light:border-black/5 py-3 text-white light:text-black focus:outline-none focus:border-cyan-400/50 light:focus:border-blue-600/50 transition-all text-lg placeholder-transparent"
                        placeholder="Subject"
                      />
                      <label className="absolute left-0 top-3 text-gray-500 light:text-gray-400 text-sm transition-all cursor-text
                        peer-focus:-top-4 peer-focus:text-xs peer-focus:text-cyan-400 light:peer-focus:text-blue-600
                        peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-cyan-400 light:peer-[:not(:placeholder-shown)]:text-blue-600">
                        Subject
                      </label>
                      <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-cyan-400 light:bg-blue-600 peer-focus:w-full transition-all duration-500" />
                    </div>
                    {errors.subject && <p className="text-red-400 text-xs mt-1 animate-fadeIn">{errors.subject}</p>}
                  </div>

                  {/* Message Input */}
                  <div
                    className="space-y-1 group relative input-glow-group"
                    onMouseMove={handleMouseMove}
                  >
                    <div className="relative">
                      <textarea
                        required
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={4}
                        className="peer w-full bg-transparent border-b border-white/10 light:border-black/5 py-3 text-white light:text-black focus:outline-none focus:border-cyan-400/50 light:focus:border-blue-600/50 transition-all text-lg resize-none placeholder-transparent"
                        placeholder="Message"
                      />
                      <label className="absolute left-0 top-3 text-gray-500 light:text-gray-400 text-sm transition-all cursor-text
                        peer-focus:-top-4 peer-focus:text-xs peer-focus:text-cyan-400 light:peer-focus:text-blue-600
                        peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-cyan-400 light:peer-[:not(:placeholder-shown)]:text-blue-600">
                        Tell me about your project...
                      </label>
                      <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-cyan-400 light:bg-blue-600 peer-focus:w-full transition-all duration-500" />
                    </div>
                    {errors.message && <p className="text-red-400 text-xs mt-1 animate-fadeIn">{errors.message}</p>}
                  </div>

                  <div className="pt-4">
                    <MagneticButton className="w-full">
                      <button
                        disabled={formState === 'sending'}
                        className="w-full group relative flex items-center justify-center gap-3 px-8 py-5 bg-white light:bg-black text-black light:text-white font-bold rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,255,255,0.4)] light:hover:shadow-[0_0_40px_rgba(0,0,0,0.1)] active:scale-95 disabled:opacity-50"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-sky-500 opacity-0 group-hover:opacity-20 transition-opacity" />
                        {formState === 'sending' ? (
                          <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                          <>
                            <span>Let’s Connect</span>
                            <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                          </>
                        )}
                      </button>
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
