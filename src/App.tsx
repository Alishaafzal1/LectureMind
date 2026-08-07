import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { AddLectureModal } from './components/AddLectureModal';
import { SampleLecturesGrid } from './components/SampleLecturesGrid';
import { LectureCard } from './components/LectureCard';
import { LectureView } from './components/LectureView';
import { Lecture, Flashcard } from './types';
import { SAMPLE_LECTURES } from './data/samples';
import { 
  getSavedLectures, 
  saveLecture, 
  deleteLecture, 
  updateFlashcardMastery, 
  resetFlashcardProgress 
} from './utils/storage';
import { Sparkles, PlusCircle, BookOpen, Search, Languages, HelpCircle } from 'lucide-react';

export default function App() {
  const [lectures, setLectures] = useState<Lecture[]>([]);
  const [selectedLecture, setSelectedLecture] = useState<Lecture | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [showSamples, setShowSamples] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Load lectures on mount
  useEffect(() => {
    const loaded = getSavedLectures();
    setLectures(loaded);
  }, []);

  // Compute available categories
  const categories = ['All', ...Array.from(new Set(lectures.map((l) => l.category || 'General')))];

  // Filter lectures
  const filteredLectures = lectures.filter((l) => {
    const matchesSearch =
      l.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.detectedLanguage.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (l.channelTitle && l.channelTitle.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = selectedCategory === 'All' || l.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleLectureCreated = (newLecture: Lecture) => {
    saveLecture(newLecture);
    const updated = getSavedLectures();
    setLectures(updated);
    setSelectedLecture(newLecture);
  };

  const handleDeleteLecture = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const updated = deleteLecture(id);
    setLectures(updated);
    if (selectedLecture?.id === id) {
      setSelectedLecture(null);
    }
  };

  const handleUpdateCardMastery = (cardId: string, mastered: boolean, difficulty?: 'easy' | 'medium' | 'hard') => {
    if (!selectedLecture) return;
    const updatedLecture = updateFlashcardMastery(selectedLecture.id, cardId, mastered, difficulty);
    if (updatedLecture) {
      setSelectedLecture({ ...updatedLecture });
      setLectures(getSavedLectures());
    }
  };

  const handleResetProgress = () => {
    if (!selectedLecture) return;
    const updatedLecture = resetFlashcardProgress(selectedLecture.id);
    if (updatedLecture) {
      setSelectedLecture({ ...updatedLecture });
      setLectures(getSavedLectures());
    }
  };

  const handleAddExtraCards = (newCards: Flashcard[]) => {
    if (!selectedLecture) return;
    const updated = {
      ...selectedLecture,
      flashcards: [...selectedLecture.flashcards, ...newCards]
    };
    saveLecture(updated);
    setSelectedLecture(updated);
    setLectures(getSavedLectures());
  };

  // IF A LECTURE IS SELECTED -> SHOW DETAIL WORKSPACE
  if (selectedLecture) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] text-[#1A1A1A] selection:bg-indigo-500/20 font-sans">
        <Header
          onOpenAddModal={() => setIsAddModalOpen(true)}
          onOpenSamples={() => setShowSamples(!showSamples)}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          categories={categories}
          totalLecturesCount={lectures.length}
        />

        <main className="pb-16">
          <LectureView
            lecture={selectedLecture}
            onBack={() => setSelectedLecture(null)}
            onUpdateCardMastery={handleUpdateCardMastery}
            onResetProgress={handleResetProgress}
            onDeleteLecture={handleDeleteLecture}
            onAddExtraCards={handleAddExtraCards}
          />
        </main>

        <AddLectureModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onLectureCreated={handleLectureCreated}
        />
      </div>
    );
  }

  // LIBRARY HOME VIEW
  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1A1A1A] selection:bg-indigo-500/20 font-sans">
      <Header
        onOpenAddModal={() => setIsAddModalOpen(true)}
        onOpenSamples={() => setShowSamples(!showSamples)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        categories={categories}
        totalLecturesCount={lectures.length}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Hero Welcome Banner */}
        <div className="relative rounded-2xl bg-white border border-gray-200 p-6 sm:p-8 overflow-hidden shadow-xs">
          <div className="relative z-10 max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>Multilingual YouTube Lecture Study Accelerator</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight leading-tight">
              Turn Any YouTube Video into Clean Notes & Automated Flashcards
            </h1>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Add lectures in <strong className="text-indigo-600">English, Spanish, French, Japanese, Hindi, German, Mandarin or any language</strong>. Gemini AI extracts executive summaries, builds structured markdown notes, and generates interactive flashcards for effective recall.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs transition-all cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Add Your First YouTube Video</span>
              </button>

              <button
                onClick={() => setShowSamples(!showSamples)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-200 transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-amber-500" />
                <span>{showSamples ? 'Hide Samples' : 'Explore Sample Multilingual Lectures'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Optional Sample Lectures Section */}
        {showSamples && (
          <SampleLecturesGrid
            samples={SAMPLE_LECTURES}
            onSelectSample={(sample) => {
              saveLecture(sample);
              setLectures(getSavedLectures());
              setSelectedLecture(sample);
            }}
            onClose={() => setShowSamples(false)}
          />
        )}

        {/* Library Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <span>Your Saved Lectures</span>
              <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded-full border border-gray-200">
                {filteredLectures.length}
              </span>
            </h2>

            {searchQuery && (
              <span className="text-xs text-gray-500">
                Searching for "<strong className="text-indigo-600">{searchQuery}</strong>"
              </span>
            )}
          </div>

          {filteredLectures.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredLectures.map((lecture) => (
                <LectureCard
                  key={lecture.id}
                  lecture={lecture}
                  onSelect={setSelectedLecture}
                  onDelete={handleDeleteLecture}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center space-y-4 shadow-xs">
              <div className="w-12 h-12 rounded-2xl bg-gray-50 text-gray-400 flex items-center justify-center mx-auto border border-gray-200">
                <Search className="w-6 h-6" />
              </div>

              <div className="max-w-md mx-auto">
                <h3 className="text-sm font-semibold text-gray-900">No lectures found</h3>
                <p className="text-xs text-gray-500 mt-1">
                  {searchQuery
                    ? `No lectures matched "${searchQuery}". Try clearing your search.`
                    : 'Your library is empty. Click "Add YouTube Video" above or try our pre-loaded samples!'}
                </p>
              </div>

              <div className="pt-2 flex items-center justify-center gap-3">
                {searchQuery ? (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 text-xs font-medium text-gray-700 border border-gray-200"
                  >
                    Clear Search
                  </button>
                ) : (
                  <button
                    onClick={() => setIsAddModalOpen(true)}
                    className="px-5 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-xs font-semibold text-white shadow-xs"
                  >
                    Add YouTube Video
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Add Lecture Modal */}
      <AddLectureModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onLectureCreated={handleLectureCreated}
      />
    </div>
  );
}
