import React from 'react';
import { Sparkles, ArrowRight, Languages, BookOpen, Layers } from 'lucide-react';
import { Lecture } from '../types';

interface SampleLecturesGridProps {
  samples: Lecture[];
  onSelectSample: (sample: Lecture) => void;
  onClose?: () => void;
}

export const SampleLecturesGrid: React.FC<SampleLecturesGridProps> = ({
  samples,
  onSelectSample,
  onClose,
}) => {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 mb-8 shadow-xs">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-5 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-100 text-amber-600">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-gray-900 flex items-center gap-2">
              <span>Try Sample Multilingual Lectures</span>
              <span className="text-[11px] font-medium text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                Ready to Study
              </span>
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Explore pre-analyzed videos in English, Spanish, French, Japanese, and Physics/Bio/AI topics
            </p>
          </div>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="text-xs text-gray-500 hover:text-gray-800 bg-gray-100 px-3 py-1.5 rounded-full border border-gray-200"
          >
            Hide Samples
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {samples.map((sample) => {
          const masteredCount = sample.flashcards.filter((f) => f.mastered).length;
          const totalCards = sample.flashcards.length;

          return (
            <div
              key={sample.id}
              onClick={() => onSelectSample(sample)}
              className="group bg-gray-50/80 hover:bg-white border border-gray-200 hover:border-indigo-300 rounded-xl p-3.5 transition-all cursor-pointer flex flex-col justify-between hover:shadow-md"
            >
              <div>
                <div className="relative aspect-video rounded-lg overflow-hidden mb-3 border border-gray-200 bg-gray-900">
                  <img
                    src={sample.thumbnailUrl}
                    alt={sample.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-md px-2 py-0.5 rounded-full text-[10px] font-semibold text-gray-800 border border-gray-200 flex items-center gap-1 shadow-xs">
                    <Languages className="w-3 h-3 text-indigo-600" />
                    <span>{sample.detectedLanguage}</span>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-amber-50 px-2 py-0.5 rounded-full text-[10px] font-medium text-amber-700 border border-amber-200">
                    {sample.category}
                  </div>
                </div>

                <h3 className="text-xs font-semibold text-gray-900 group-hover:text-indigo-600 line-clamp-2 mb-1.5 leading-snug">
                  {sample.title}
                </h3>

                <p className="text-[11px] text-gray-500 line-clamp-2 mb-3">
                  {sample.summary}
                </p>
              </div>

              <div className="pt-2.5 border-t border-gray-100 flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-1 text-gray-500">
                  <Layers className="w-3.5 h-3.5 text-indigo-600" />
                  <span>{totalCards} Flashcards</span>
                </div>

                <span className="text-indigo-600 font-semibold group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                  <span>Explore</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
