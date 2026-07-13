'use client';

import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

interface Movie {
  id: number;
  title: string;
  poster: string;
}

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="relative min-w-[250px] h-[375px] rounded-lg overflow-hidden cursor-pointer group flex-shrink-0"
    >
      {/* Image */}
      <img
        src={movie.poster}
        alt={movie.title}
        className="w-full h-full object-cover group-hover:brightness-50 transition"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
        <motion.button
          whileHover={{ scale: 1.1 }}
          className="bg-red-600 hover:bg-red-700 p-4 rounded-full transition"
        >
          <Play size={24} fill="white" />
        </motion.button>
      </div>

      {/* Title */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
        <p className="text-white font-semibold text-sm line-clamp-2">
          {movie.title}
        </p>
      </div>
    </motion.div>
  );
}
