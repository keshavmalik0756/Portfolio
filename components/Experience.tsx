import React from 'react';

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-white/5">
      <div className="container px-4">
        <h2 className="text-3xl font-bold mb-12 text-center">Experience</h2>
        <div className="max-w-3xl mx-auto space-y-8">
          {[1, 2].map((exp) => (
            <div key={exp} className="relative pl-8 border-l border-white/10 pb-8">
              <div className="absolute w-4 h-4 rounded-full bg-white left-[-8px] top-0 border-4 border-black"></div>
              <div className="mb-1 text-sm text-gray-500">2023 - Present</div>
              <h3 className="text-xl font-semibold mb-1">Senior Frontend Engineer</h3>
              <h4 className="text-gray-400 mb-4">Tech Company Inc.</h4>
              <p className="text-gray-300">
                Led the development of a high-performance web application utilizing modern React paradigms, resulting in a 40% improvement in load times.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
