import React from 'react';
import { Youtube, Layers, Trash2, ArrowRight, Languages, CheckCircle2, BookOpen } from 'lucide-react';
import { Lecture } from '../types';

interface LectureCardProps {
  lecture: Lecture;
  onSelect: (lecture: Lecture) => void;
  onDelete: (id: string, e: React.MouseEvent) => void;
}

export const LectureCard: React.FC<LectureCardProps> = ({
  lecture,
  onSelect,
  onDelete,
}) => {
  const totalCards = lecture.flashcards.length;
  const masteredCards = lecture.flashcards.filter((c) => c.mastered).length;
  const masteryPercentage = totalCards > 0 ? Math.round((masteredCards / totalCards) * 100) : 0;

  return (
    <div
      onClick={() => onSelect(lecture)}
      className="group bg-white border border-gray-200 hover:border-indigo-300 rounded-2xl p-4 transition-all duration-200 cursor-pointer flex flex-col justify-between shadow-xs hover:shadow-md"
    >
      <div>
        {/* Thumbnail Header */}
        <div className="relative aspect-video rounded-xl overflow-hidden mb-3.5 border border-gray-100 bg-gray-900">
          <img
            src={lecture.thumbnailUrl}
            alt={lecture.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

          {/* Badges */}
          <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
            <span className="bg-white/90 backdrop-blur-md text-gray-800 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-gray-200 flex items-center gap-1 shadow-xs">
              <Languages className="w-3 h-3 text-indigo-600" />
              {lecture.detectedLanguage}
            </span>
            {lecture.difficultyLevel && (
              <span className="bg-amber-50 text-amber-700 text-[10px] font-medium px-2 py-0.5 rounded-full border border-amber-200 shadow-xs">
                {lecture.difficultyLevel}
              </span>
            )}
          </div>

          {/* Delete Icon */}
          <button
            onClick={(e) => onDelete(lecture.id, e)}
            title="Delete lecture from library"
            className="absolute top-2.5 right-2.5 p-1.5 bg-white/90 hover:bg-red-50 text-gray-500 hover:text-red-600 rounded-full transition-colors border border-gray-200 opacity-0 group-hover:opacity-100 shadow-xs"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>

          {/* Bottom Channel Label */}
          <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-[11px] text-white">
            <span className="truncate font-medium flex items-center gap-1">
              <Youtube className="w-3.5 h-3.5 text-red-500 shrink-0" />
              {lecture.channelTitle || 'YouTube Video'}
            </span>
            <span className="text-[10px] bg-black/60 px-1.5 py-0.5 rounded text-gray-200">
              {lecture.category || 'General'}
            </span>
          </div>
        </div>

        {/* Title & Summary */}
        <h3 className="text-sm font-semibold text-gray-900 group-hover:text-indigo-600 line-clamp-2 leading-snug mb-1.5 transition-colors">
          {lecture.title}
        </h3>

        <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed mb-4">
          {lecture.summary}
        </p>
      </div>

      {/* Footer & Progress Bar */}
      <div>
        {/* Flashcard Mastery Bar */}
        <div className="mb-3.5 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
          <div className="flex items-center justify-between text-[11px] mb-1.5 font-medium">
            <span className="text-gray-500 flex items-center gap-1">
              <Layers className="w-3.5 h-3.5 text-indigo-600" />
              Flashcard Mastery
            </span>
            <span className="text-indigo-600 font-bold">
              {masteredCards}/{totalCards} ({masteryPercentage}%)
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-indigo-600 h-full rounded-full transition-all duration-500"
              style={{ width: `${masteryPercentage}%` }}
            />
          </div>
        </div>

        {/* Action Button */}
        <div className="flex items-center justify-between pt-1 text-xs">
          <span className="text-gray-400 text-[11px]">
            {new Date(lecture.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
          </span>

          <span className="text-indigo-600 font-semibold inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            <span>Study Notes</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
};
