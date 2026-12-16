import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { 
  RotateCw, CheckCircle2, XCircle, Volume2, Lightbulb, ChevronLeft, ChevronRight, 
  RotateCcw, Sparkles, Layers, ListFilter, PlusCircle, Check, Loader2, HelpCircle 
} from 'lucide-react';
import { Flashcard, Lecture } from '../types';

interface FlashcardDeckProps {
  lecture: Lecture;
  onUpdateCardMastery: (cardId: string, mastered: boolean, difficulty?: 'easy' | 'medium' | 'hard') => void;
  onResetProgress: () => void;
  onAddExtraCards?: (newCards: Flashcard[]) => void;
}

export const FlashcardDeck: React.FC<FlashcardDeckProps> = ({
  lecture,
  onUpdateCardMastery,
  onResetProgress,
  onAddExtraCards,
}) => {
  const cards = lecture.flashcards;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [viewMode, setViewMode] = useState<'flip' | 'list'>('flip');
  const [isGeneratingExtra, setIsGeneratingExtra] = useState(false);
  const [listSearchQuery, setListSearchQuery] = useState('');

  if (!cards || cards.length === 0) {
    return (
      <div className="p-8 text-center bg-slate-900 rounded-2xl border border-slate-800">
        <Layers className="w-12 h-12 text-slate-600 mx-auto mb-3" />
        <p className="text-slate-300 font-medium text-sm">No flashcards available for this lecture yet.</p>
      </div>
    );
  }

  const currentCard = cards[currentIndex] || cards[0];
  const masteredCount = cards.filter((c) => c.mastered).length;
  const totalCards = cards.length;
  const isAllMastered = masteredCount === totalCards;

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNext = () => {
    setIsFlipped(false);
    setShowHint(false);
    setCurrentIndex((prev) => (prev + 1) % totalCards);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setShowHint(false);
    setCurrentIndex((prev) => (prev - 1 + totalCards) % totalCards);
  };

  const handleMarkMastery = (mastered: boolean, difficulty?: 'easy' | 'medium' | 'hard') => {
    onUpdateCardMastery(currentCard.id, mastered, difficulty);
    
    // Check if this was the last unmastered card
    if (mastered && masteredCount + 1 === totalCards) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    }

    // Auto advance to next card after marking
    setTimeout(() => {
      handleNext();
    }, 300);
  };

  const handleSpeakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel(); // Stop ongoing speech
      const utterance = new SpeechSynthesisUtterance(text);
      
      // Basic language map
      const langMap: Record<string, string> = {
        Spanish: 'es-ES',
        French: 'fr-FR',
        German: 'de-DE',
        Japanese: 'ja-JP',
        Hindi: 'hi-IN',
        Mandarin: 'zh-CN',
        Arabic: 'ar-SA',
        Portuguese: 'pt-BR',
        English: 'en-US'
      };

      const langCode = langMap[lecture.detectedLanguage] || 'en-US';
      utterance.lang = langCode;
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleGenerateExtraCards = async () => {
    setIsGeneratingExtra(true);
    try {
      const res = await fetch('/api/more-flashcards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lectureTitle: lecture.title,
          lectureNotesMarkdown: lecture.lectureNotesMarkdown,
          targetLanguage: lecture.outputLanguage,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.flashcards && data.flashcards.length > 0 && onAddExtraCards) {
          onAddExtraCards(data.flashcards);
        }
      }
    } catch (e) {
      console.error('Failed to generate extra cards:', e);
    } finally {
      setIsGeneratingExtra(false);
    }
  };

  const filteredCardsList = cards.filter((c) =>
    c.question.toLowerCase().includes(listSearchQuery.toLowerCase()) ||
    c.answer.toLowerCase().includes(listSearchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* Top Deck Stats & Controls */}
      <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Progress summary */}
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100">
              <Layers className="w-5 h-5" />
            </span>
            <div>
              <p className="text-xs font-semibold text-gray-900">
                Card {currentIndex + 1} of {totalCards}
              </p>
              <p className="text-[11px] text-gray-500">
                {masteredCount} Mastered ({Math.round((masteredCount / totalCards) * 100)}%)
              </p>
            </div>
          </div>

          <div className="hidden sm:block h-8 w-px bg-gray-200" />

          {/* Progress bar */}
          <div className="flex-1 sm:w-36">
            <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden border border-gray-200">
              <div
                className="bg-indigo-600 h-full rounded-full transition-all duration-300"
                style={{ width: `${(masteredCount / totalCards) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Action Toggles */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end text-xs">
          <button
            onClick={() => setViewMode(viewMode === 'flip' ? 'list' : 'flip')}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200 transition-colors cursor-pointer"
          >
            {viewMode === 'flip' ? (
              <>
                <ListFilter className="w-3.5 h-3.5 text-indigo-600" />
                <span>List View</span>
              </>
            ) : (
              <>
                <Layers className="w-3.5 h-3.5 text-indigo-600" />
                <span>Practice Mode</span>
              </>
            )}
          </button>

          <button
            onClick={onResetProgress}
            title="Reset deck progress"
            className="p-1.5 rounded-full bg-gray-50 hover:bg-gray-100 text-gray-500 hover:text-gray-800 border border-gray-200 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* VIEW MODE: Interactive 3D Flip Card */}
      {viewMode === 'flip' && (
        <div className="space-y-6">
          
          {/* Card Container */}
          <div className="relative min-h-[320px] sm:min-h-[360px] w-full perspective-1000">
            
            {/* Card Flip Inner */}
            <div
              onClick={handleFlip}
              className="w-full h-full cursor-pointer relative group transition-transform duration-500 transform-style-preserve-3d"
            >
              <div
                className={`w-full min-h-[320px] sm:min-h-[360px] p-6 sm:p-8 rounded-2xl border transition-all duration-500 flex flex-col justify-between select-none shadow-xs ${
                  isFlipped
                    ? 'bg-indigo-50/40 border-indigo-200'
                    : 'bg-white border-gray-200 hover:border-gray-300'
                }`}
              >
                {/* Card Top Toolbar */}
                <div className="flex items-center justify-between border-b border-gray-100 pb-3 text-xs">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${
                        currentCard.mastered
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-indigo-50 text-indigo-700 border-indigo-100'
                      }`}
                    >
                      {currentCard.mastered ? '✓ Mastered' : 'Practice Card'}
                    </span>

                    {currentCard.difficulty && (
                      <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">
                        {currentCard.difficulty}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSpeakText(isFlipped ? currentCard.answer : currentCard.question);
                      }}
                      className="p-1.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-indigo-600 border border-gray-200 transition-colors"
                      title="Read aloud in video language"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>

                    <span className="text-[11px] text-gray-400 flex items-center gap-1">
                      <RotateCw className="w-3 h-3 text-indigo-600" />
                      <span>Click to flip</span>
                    </span>
                  </div>
                </div>

                {/* Card Main Body Content */}
                <div className="my-auto py-6">
                  {!isFlipped ? (
                    // FRONT OF CARD (Question)
                    <div className="space-y-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                        Question:
                      </p>
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 leading-snug">
                        {currentCard.question}
                      </h3>

                      {/* Hint section */}
                      {currentCard.hint && (
                        <div className="pt-2">
                          {!showHint ? (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setShowHint(true);
                              }}
                              className="text-xs text-amber-700 hover:text-amber-800 flex items-center gap-1 font-medium bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200"
                            >
                              <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                              <span>Show Hint</span>
                            </button>
                          ) : (
                            <div
                              onClick={(e) => e.stopPropagation()}
                              className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 animate-in fade-in"
                            >
                              <span className="font-semibold text-amber-800">💡 Hint: </span>
                              {currentCard.hint}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ) : (
                    // BACK OF CARD (Answer & Explanation)
                    <div className="space-y-4 animate-in fade-in duration-300">
                      <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
                        Answer:
                      </p>
                      <div className="text-base sm:text-lg font-bold text-gray-900 leading-relaxed">
                        {currentCard.answer}
                      </div>

                      {currentCard.explanation && (
                        <div className="p-3.5 bg-white/80 rounded-xl border border-indigo-100 text-xs text-gray-700 leading-relaxed">
                          <span className="font-semibold text-indigo-700 block mb-1">Explanation:</span>
                          {currentCard.explanation}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Card Bottom Helper */}
                <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-400">
                  <span>{isFlipped ? 'Showing Answer' : 'Showing Question'}</span>
                  <span className="hidden sm:inline">Use ← / → keys to navigate, Space to flip</span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation & Self-Grading Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-gray-200 shadow-xs">
            
            {/* Prev Card */}
            <button
              onClick={handlePrev}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold border border-gray-200 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            {/* Self Grading Buttons */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-center">
              <button
                onClick={() => handleMarkMastery(false, 'hard')}
                className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                  !currentCard.mastered
                    ? 'bg-red-50 text-red-700 border-red-200'
                    : 'bg-gray-100 text-gray-600 border-gray-200 hover:text-gray-900'
                }`}
              >
                <XCircle className="w-4 h-4 text-red-500" />
                <span>Need Practice</span>
              </button>

              <button
                onClick={() => handleMarkMastery(true, 'easy')}
                className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                  currentCard.mastered
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600 shadow-xs'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Mark Mastered</span>
              </button>
            </div>

            {/* Next Card */}
            <button
              onClick={handleNext}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Celebration Banner when Deck Mastered */}
          {isAllMastered && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center justify-between gap-4 animate-in fade-in">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-100 border border-emerald-200 text-emerald-700">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-emerald-900">Deck Mastered! 🎉</h4>
                  <p className="text-emerald-700 mt-0.5">You have mastered all {totalCards} flashcards in this lecture.</p>
                </div>
              </div>

              <button
                onClick={onResetProgress}
                className="px-3.5 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors shrink-0 shadow-xs"
              >
                Review Again
              </button>
            </div>
          )}
        </div>
      )}

      {/* VIEW MODE: Searchable Cards List */}
      {viewMode === 'list' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4 bg-white p-3.5 rounded-xl border border-gray-200 shadow-xs">
            <input
              type="text"
              placeholder="Search in flashcards..."
              value={listSearchQuery}
              onChange={(e) => setListSearchQuery(e.target.value)}
              className="bg-gray-50 text-gray-900 text-xs px-3 py-2 rounded-lg border border-gray-200 w-full max-w-xs focus:outline-none focus:bg-white focus:border-indigo-500"
            />

            {onAddExtraCards && (
              <button
                onClick={handleGenerateExtraCards}
                disabled={isGeneratingExtra}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors disabled:opacity-50 shadow-xs"
              >
                {isGeneratingExtra ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <PlusCircle className="w-3.5 h-3.5" />
                )}
                <span>Generate 5 Extra Harder Cards</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCardsList.map((card, index) => (
              <div
                key={card.id}
                className={`p-4 rounded-xl border transition-all ${
                  card.mastered
                    ? 'bg-emerald-50/40 border-emerald-200'
                    : 'bg-white border-gray-200'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2 text-xs">
                  <span className="font-semibold text-indigo-600">Card #{index + 1}</span>
                  <button
                    onClick={() => onUpdateCardMastery(card.id, !card.mastered)}
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${
                      card.mastered
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                        : 'bg-gray-100 text-gray-600 border-gray-200'
                    }`}
                  >
                    {card.mastered ? '✓ Mastered' : 'Mark Mastered'}
                  </button>
                </div>

                <div className="space-y-2 text-xs">
                  <div>
                    <span className="text-gray-400 font-semibold block">Q:</span>
                    <p className="text-gray-900 font-medium">{card.question}</p>
                  </div>

                  <div className="pt-2 border-t border-gray-100">
                    <span className="text-emerald-600 font-semibold block">A:</span>
                    <p className="text-gray-700">{card.answer}</p>
                  </div>

                  {card.explanation && (
                    <p className="text-[11px] text-gray-500 italic pt-1">{card.explanation}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
