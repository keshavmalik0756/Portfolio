import React from 'react';

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20">
      <div className="container px-4 text-center">
        <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500 mb-6 tracking-tight">
          Creative Developer
        </h1>
        <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
          Building premium, interactive web experiences with modern technologies.
        </p>
        <div className="flex gap-4 justify-center">
          <button className="px-8 py-3 bg-white text-black font-medium rounded-full hover:bg-gray-200 transition-colors">
            View Work
          </button>
          <button className="px-8 py-3 border border-white/20 rounded-full hover:bg-white/10 transition-colors">
            Contact Me
          </button>
        </div>
      </div>
    </section>
  );
}
