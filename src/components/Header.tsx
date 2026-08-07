import React from 'react';
import { Sparkles, PlusCircle, BookOpen, Search, Languages, HelpCircle } from 'lucide-react';

interface HeaderProps {
  onOpenAddModal: () => void;
  onOpenSamples: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  categories: string[];
  totalLecturesCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenAddModal,
  onOpenSamples,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  categories,
  totalLecturesCount,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-gray-200 text-gray-900 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo & Branding */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm shadow-indigo-200 shrink-0">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-lg tracking-tight text-gray-900">
                  LumenStudy
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-indigo-50 text-indigo-700 border border-indigo-100">
                  <Languages className="w-3 h-3 mr-1 text-indigo-600" /> Multilingual AI
                </span>
              </div>
              <p className="text-xs text-gray-500 hidden sm:block">
                YouTube Lectures to Notes, Summaries & Flashcards
              </p>
            </div>
          </div>

          {/* Search Bar (Mid) */}
          <div className="flex-1 max-w-md hidden md:block">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Paste YouTube URL or search library..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-gray-100 text-gray-800 text-sm pl-9 pr-4 py-2 rounded-full border border-transparent focus:bg-white focus:border-indigo-300 focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder:text-gray-400"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-700"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onOpenSamples}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-200 transition-all cursor-pointer"
              title="Explore sample lectures in multiple languages"
            >
              <BookOpen className="w-3.5 h-3.5 text-amber-500" />
              <span className="hidden sm:inline">Samples & Demo</span>
            </button>

            <button
              onClick={onOpenAddModal}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm shadow-indigo-200 transition-all cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Add YouTube Video</span>
            </button>
          </div>
        </div>

        {/* Categories Bar & Search on Mobile */}
        <div className="py-2.5 border-t border-gray-100 flex items-center justify-between gap-4 overflow-x-auto text-xs no-scrollbar">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-gray-400 font-medium mr-1">Filter:</span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-full transition-all font-medium cursor-pointer text-xs ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-gray-100 text-gray-600 hover:text-gray-900 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="text-gray-400 text-xs shrink-0 hidden sm:block">
            {totalLecturesCount} {totalLecturesCount === 1 ? 'Lecture' : 'Lectures'} in library
          </div>
        </div>
      </div>
    </header>
  );
};
