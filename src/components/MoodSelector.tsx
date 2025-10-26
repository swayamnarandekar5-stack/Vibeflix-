interface Mood {
  emoji: string;
  label: string;
  value: string;
  gradient: string;
}

const moods: Mood[] = [
  { emoji: '😊', label: 'Happy', value: 'happy', gradient: 'from-yellow-400 to-orange-500' },
  { emoji: '😢', label: 'Sad', value: 'sad', gradient: 'from-blue-400 to-blue-600' },
  { emoji: '🤩', label: 'Excited', value: 'excited', gradient: 'from-pink-500 to-red-500' },
  { emoji: '💕', label: 'Romantic', value: 'romantic', gradient: 'from-pink-400 to-rose-500' },
  { emoji: '🤔', label: 'Thoughtful', value: 'thoughtful', gradient: 'from-purple-400 to-purple-600' },
  { emoji: '😱', label: 'Scared', value: 'scared', gradient: 'from-gray-600 to-gray-800' },
  { emoji: '🎬', label: 'Adventurous', value: 'adventurous', gradient: 'from-green-400 to-teal-500' },
  { emoji: '😌', label: 'Relaxed', value: 'relaxed', gradient: 'from-cyan-400 to-blue-400' },
];

interface MoodSelectorProps {
  selectedMood: string;
  onMoodChange: (mood: string) => void;
}

export function MoodSelector({ selectedMood, onMoodChange }: MoodSelectorProps) {
  return (
    <div className="w-full">
      <h2 className="text-3xl font-bold text-center mb-8 text-amber-50 tracking-wide drop-shadow-lg">
        How are you feeling today?
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {moods.map((mood) => (
          <button
            key={mood.value}
            onClick={() => onMoodChange(mood.value)}
            className={`
              relative p-6 rounded-2xl transition-all duration-300 transform
              ${selectedMood === mood.value
                ? 'scale-110 shadow-2xl ring-4 ring-amber-400'
                : 'hover:scale-105 shadow-lg hover:shadow-xl'
              }
              bg-gradient-to-br ${mood.gradient}
              backdrop-blur-sm border-2 border-white/20
            `}
          >
            <div className="text-5xl mb-2 drop-shadow-lg">{mood.emoji}</div>
            <div className="text-white font-bold text-lg drop-shadow-md">{mood.label}</div>

            {selectedMood === mood.value && (
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl opacity-30 blur-xl -z-10 animate-pulse"></div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
