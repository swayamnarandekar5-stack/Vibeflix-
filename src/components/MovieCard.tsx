import { Film, Star } from 'lucide-react';
import type { Movie } from '../lib/supabase';

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <div className="group relative bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-xl overflow-hidden shadow-2xl transform transition-all duration-500 hover:scale-105 hover:shadow-amber-500/20">
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent opacity-90 z-10"></div>

      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-red-500 to-amber-500"></div>

      {movie.poster_url ? (
        <img
          src={movie.poster_url}
          alt={movie.title}
          className="w-full h-96 object-cover"
        />
      ) : (
        <div className="w-full h-96 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
          <Film className="w-24 h-24 text-amber-500/30" />
        </div>
      )}

      <div className="absolute inset-0 z-20 p-6 flex flex-col justify-end">
        <div className="flex items-center gap-2 mb-2">
          <div className="flex items-center gap-1 bg-amber-500/20 backdrop-blur-sm px-3 py-1 rounded-full border border-amber-500/30">
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span className="text-amber-100 font-semibold text-sm">{movie.rating.toFixed(1)}</span>
          </div>
          <span className="text-gray-300 text-sm bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full border border-gray-600/30">
            {movie.year}
          </span>
          <span className="text-gray-300 text-sm bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full border border-gray-600/30">
            {movie.language}
          </span>
        </div>

        <h3 className="text-2xl font-bold text-amber-50 mb-2 drop-shadow-lg tracking-wide">
          {movie.title}
        </h3>

        <p className="text-gray-300 text-sm line-clamp-3 leading-relaxed">
          {movie.description}
        </p>

        <div className="mt-4 pt-4 border-t border-amber-500/20">
          <span className="text-xs text-amber-400 uppercase tracking-wider font-semibold">
            {movie.mood}
          </span>
        </div>
      </div>

      <div className="absolute inset-0 border-2 border-transparent group-hover:border-amber-500/50 rounded-xl transition-all duration-500 pointer-events-none"></div>
    </div>
  );
}
