import React from 'react';

export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="container px-4 text-center max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold mb-6">Let's Work Together</h2>
        <p className="text-gray-400 mb-12">
          I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>
        <button className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors text-lg">
          Get In Touch
        </button>
      </div>
    </section>
  );
}
