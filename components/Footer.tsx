import React from 'react';

export default function Footer() {
  return (
    <footer className="py-8 border-t border-white/10 text-center text-gray-500 text-sm">
      <div className="container px-4">
        <p>© {new Date().getFullYear()} Designed & Developed by You. All rights reserved.</p>
      </div>
    </footer>
  );
}
