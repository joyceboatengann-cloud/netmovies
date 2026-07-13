'use client';

import { useState } from 'react';
import { Search, Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 z-50 w-full bg-gradient-to-b from-black via-black to-transparent">
      <div className="px-6 py-4 flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-3xl font-bold text-red-600"
        >
          NETMOVIES
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          <a href="#" className="hover:text-red-600 transition">
            Home
          </a>
          <a href="#" className="hover:text-red-600 transition">
            Movies
          </a>
          <a href="#" className="hover:text-red-600 transition">
            TV Shows
          </a>
          <a href="#" className="hover:text-red-600 transition">
            New & Popular
          </a>
        </div>

        {/* Right Section */}
        <div className="flex gap-4 items-center">
          <button className="p-2 hover:bg-gray-900 rounded-full transition">
            <Search size={20} />
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-gray-900 rounded-full transition"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden bg-black border-t border-gray-800 px-6 py-4"
        >
          <div className="flex flex-col gap-4">
            <a href="#" className="hover:text-red-600 transition">
              Home
            </a>
            <a href="#" className="hover:text-red-600 transition">
              Movies
            </a>
            <a href="#" className="hover:text-red-600 transition">
              TV Shows
            </a>
            <a href="#" className="hover:text-red-600 transition">
              New & Popular
            </a>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
