import React from 'react';

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="container px-4">
        <h2 className="text-3xl font-bold mb-12">About Me</h2>
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6 text-gray-400">
            <p>
              I am a passionate developer focused on creating advanced and visually stunning web applications.
            </p>
            <p>
              With expertise in React, Next.js, and modern CSS frameworks, I build user interfaces that stand out.
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
            {/* Visual element placeholder */}
            <div className="aspect-video bg-white/5 rounded-xl flex items-center justify-center">
              <span className="text-gray-500">Interactive Element</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
