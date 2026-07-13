'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import MovieCard from './MovieCard';

interface MovieRowProps {
  title: string;
}

const mockMovies = [
  {
    id: 1,
    title: 'Action Adventure',
    poster: 'https://images.unsplash.com/photo-1542281286-9e0a16bb7366?w=300&h=450&fit=crop',
  },
  {
    id: 2,
    title: 'Drama Series',
    poster: 'https://images.unsplash.com/photo-1571847382686-fd588b7f5f0c?w=300&h=450&fit=crop',
  },
  {
    id: 3,
    title: 'Comedy Night',
    poster: 'https://images.unsplash.com/photo-1576680611519-5f3fdfcc6f0f?w=300&h=450&fit=crop',
  },
  {
    id: 4,
    title: 'Sci-Fi Future',
    poster: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=300&h=450&fit=crop',
  },
  {
    id: 5,
    title: 'Horror Nights',
    poster: 'https://images.unsplash.com/photo-1561691895-16b2b8ef8f5c?w=300&h=450&fit=crop',
  },
  {
    id: 6,
    title: 'Romance Tales',
    poster: 'https://images.unsplash.com/photo-1489749798305-4fea3ba63d60?w=300&h=450&fit=crop',
  },
];

export default function MovieRow({ title }: MovieRowProps) {
  const [scrollPosition, setScrollPosition] = useState(0);

  const scroll = (direction: 'left' | 'right') => {
    const container = document.getElementById(`scroll-${title}`);
    if (container) {
      const scrollAmount = 300;
      const newPosition =
        direction === 'left'
          ? scrollPosition - scrollAmount
          : scrollPosition + scrollAmount;
      container.scrollLeft = newPosition;
      setScrollPosition(newPosition);
    }
  };

  return (
    <div className="px-6 md:px-12 py-8">
      <h2 className="text-2xl md:text-3xl font-bold mb-4">{title}</h2>

      <div className="relative group">
        {/* Scroll Container */}
        <div
          id={`scroll-${title}`}
          className="flex gap-4 overflow-x-scroll scrollbar-hide scroll-smooth"
        >
          {mockMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>

        {/* Left Arrow */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/80 p-2 rounded-full transition opacity-0 group-hover:opacity-100"
        >
          <ChevronLeft size={24} />
        </motion.button>

        {/* Right Arrow */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/80 p-2 rounded-full transition opacity-0 group-hover:opacity-100"
        >
          <ChevronRight size={24} />
        </motion.button>
      </div>
    </div>
  );
}
