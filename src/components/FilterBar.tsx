import { Languages, Calendar } from 'lucide-react';

interface FilterBarProps {
  selectedLanguage: string;
  selectedYear: string;
  onLanguageChange: (language: string) => void;
  onYearChange: (year: string) => void;
  availableLanguages: string[];
  availableYears: number[];
}

export function FilterBar({
  selectedLanguage,
  selectedYear,
  onLanguageChange,
  onYearChange,
  availableLanguages,
  availableYears,
}: FilterBarProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
      <div className="relative">
        <Languages className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-amber-400" />
        <select
          value={selectedLanguage}
          onChange={(e) => onLanguageChange(e.target.value)}
          className="pl-12 pr-8 py-3 bg-black/50 backdrop-blur-md text-amber-50 rounded-xl border-2 border-amber-500/30 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 cursor-pointer transition-all duration-300 shadow-lg appearance-none font-medium min-w-[200px]"
        >
          <option value="">All Languages</option>
          {availableLanguages.map((lang) => (
            <option key={lang} value={lang}>
              {lang}
            </option>
          ))}
        </select>
      </div>

      <div className="relative">
        <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-amber-400" />
        <select
          value={selectedYear}
          onChange={(e) => onYearChange(e.target.value)}
          className="pl-12 pr-8 py-3 bg-black/50 backdrop-blur-md text-amber-50 rounded-xl border-2 border-amber-500/30 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 cursor-pointer transition-all duration-300 shadow-lg appearance-none font-medium min-w-[200px]"
        >
          <option value="">All Years</option>
          {availableYears.map((year) => (
            <option key={year} value={year.toString()}>
              {year}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
