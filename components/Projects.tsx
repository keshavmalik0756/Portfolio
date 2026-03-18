import React from 'react';

export default function Projects() {
  const projects = [1, 2, 3]; // Placeholder data

  return (
    <section id="projects" className="py-24 bg-white/5">
      <div className="container px-4">
        <h2 className="text-3xl font-bold mb-12 text-center">Featured Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((proj) => (
            <div key={proj} className="group relative rounded-2xl overflow-hidden border border-white/10 bg-black/20 hover:bg-black/40 transition-all p-6 text-left hover:-translate-y-2">
              <div className="aspect-video bg-white/5 rounded-xl mb-6"></div>
              <h3 className="text-xl font-semibold mb-2">Project Title {proj}</h3>
              <p className="text-gray-400 mb-4 line-clamp-2">
                A brief description of the project highlighting key features and the technology stack utilized.
              </p>
              <div className="flex gap-2 text-sm text-gray-500">
                <span className="px-3 py-1 bg-white/5 rounded-full">Next.js</span>
                <span className="px-3 py-1 bg-white/5 rounded-full">React</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
