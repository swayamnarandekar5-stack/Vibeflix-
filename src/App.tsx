import { useState, useEffect } from 'react';
import { Film, Clapperboard, Loader2 } from 'lucide-react';
import { supabase, type Movie } from './lib/supabase';
import { MoodSelector } from './components/MoodSelector';
import { FilterBar } from './components/FilterBar';
import { MovieCard } from './components/MovieCard';

function App() {
  const [selectedMood, setSelectedMood] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [filteredMovies, setFilteredMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [availableLanguages, setAvailableLanguages] = useState<string[]>([]);
  const [availableYears, setAvailableYears] = useState<number[]>([]);

  useEffect(() => {
    fetchMovies();
  }, []);

  useEffect(() => {
    filterMovies();
  }, [selectedMood, selectedLanguage, selectedYear, movies]);

  const fetchMovies = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('movies')
      .select('*')
      .order('rating', { ascending: false });

    if (error) {
      console.error('Error fetching movies:', error);
    } else if (data) {
      setMovies(data);

      const languages = [...new Set(data.map((m) => m.language))].sort();
      const years = [...new Set(data.map((m) => m.year))].sort((a, b) => b - a);

      setAvailableLanguages(languages);
      setAvailableYears(years);
    }
    setLoading(false);
  };

  const filterMovies = () => {
    let filtered = movies;

    if (selectedMood) {
      filtered = filtered.filter((movie) => movie.mood === selectedMood);
    }

    if (selectedLanguage) {
      filtered = filtered.filter((movie) => movie.language === selectedLanguage);
    }

    if (selectedYear) {
      filtered = filtered.filter((movie) => movie.year === parseInt(selectedYear));
    }

    setFilteredMovies(filtered);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1MSwgMTkxLCA2MSwgMC4wNSkiLz48L2c+PC9zdmc+')] opacity-20"></div>

      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-500 via-red-500 via-amber-400 to-amber-500 shadow-lg shadow-amber-500/50"></div>

      <div className="relative z-10 container mx-auto px-4 py-12">
        <header className="text-center mb-16 relative">
          <div className="flex items-center justify-center gap-4 mb-6">
            <Clapperboard className="w-16 h-16 text-amber-500 animate-pulse" />
            <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-transparent bg-clip-text drop-shadow-2xl tracking-tight">
              CineMatch
            </h1>
            <Film className="w-16 h-16 text-amber-500 animate-pulse" />
          </div>

          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Discover your perfect movie based on your current mood
          </p>

          <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl"></div>
        </header>

        <div className="max-w-6xl mx-auto mb-12">
          <MoodSelector selectedMood={selectedMood} onMoodChange={setSelectedMood} />
        </div>

        {selectedMood && (
          <div className="max-w-4xl mx-auto mb-12 animate-fadeIn">
            <FilterBar
              selectedLanguage={selectedLanguage}
              selectedYear={selectedYear}
              onLanguageChange={setSelectedLanguage}
              onYearChange={setSelectedYear}
              availableLanguages={availableLanguages}
              availableYears={availableYears}
            />
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-amber-500 animate-spin" />
          </div>
        ) : (
          <>
            {selectedMood && (
              <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold text-amber-50 mb-2">
                  {filteredMovies.length} {filteredMovies.length === 1 ? 'Movie' : 'Movies'} Found
                </h2>
                <p className="text-gray-400">Perfect for your {selectedMood} mood</p>
              </div>
            )}

            {selectedMood && filteredMovies.length === 0 ? (
              <div className="text-center py-20">
                <Film className="w-24 h-24 text-amber-500/30 mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-amber-50 mb-2">No movies found</h3>
                <p className="text-gray-400">Try adjusting your filters</p>
              </div>
            ) : (
              selectedMood && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                  {filteredMovies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie} />
                  ))}
                </div>
              )
            )}
          </>
        )}

        {!selectedMood && !loading && (
          <div className="text-center py-20">
            <div className="relative inline-block">
              <Clapperboard className="w-32 h-32 text-amber-500/40 mx-auto mb-6 animate-pulse" />
              <div className="absolute inset-0 bg-amber-500/20 blur-3xl"></div>
            </div>
            <h3 className="text-3xl font-bold text-amber-50 mb-4">Select your mood to begin</h3>
            <p className="text-gray-400 text-lg">We'll find the perfect movies for you</p>
          </div>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>
    </div>
  );
}

export default App;
