import React from 'react';

export default function Skills() {
  const skills = ['React Flow', 'Next.js App Router', 'Tailwind CSS', 'Framer Motion', 'Three.js', 'PostgreSQL', 'TypeScript', 'Node.js'];

  return (
    <section id="skills" className="py-24">
      <div className="container px-4 text-center">
        <h2 className="text-3xl font-bold mb-12">Technologies I Use</h2>
        <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
          {skills.map((skill) => (
            <div key={skill} className="px-6 py-3 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-colors cursor-default text-gray-300">
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
