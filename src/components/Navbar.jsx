import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md fixed top-0 left-0 w-full z-50 text-white transition-all duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="text-xl font-bold tracking-wide font-sans">EZ Labs</div>

          <div className="hidden md:flex space-x-6 font-sans text-lg">
            <a href="#home" className="hover:text-amber-300 transition">Home</a>
            <a href="#about" className="hover:text-amber-300 transition">About</a>
            <a href="#contact" className="hover:text-amber-300 transition">Contact</a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="focus:outline-none">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden px-4 pt-2 pb-4 space-y-2 font-sans text-lg bg-blue-700 transition-all duration-300">
          <a href="#home" className="block hover:text-amber-300">Home</a>
          <a href="#about" className="block hover:text-amber-300">About</a>
          <a href="#contact" className="block hover:text-amber-300">Contact</a>
        </div>
      )}
    </nav>
  );
}