import React, { useState } from 'react';
import { 
  ArrowLeft, Youtube, Languages, BookOpen, Layers, Bot, Download, Trash2, 
  Sparkles, CheckCircle2, ChevronDown, ChevronUp, Play, ExternalLink, Share2, Copy, Check 
} from 'lucide-react';
import { Lecture, Flashcard } from '../types';
import { FlashcardDeck } from './FlashcardDeck';
import { LectureNotesMarkdown } from './LectureNotesMarkdown';
import { StudyChat } from './StudyChat';
import { ExportModal } from './ExportModal';

interface LectureViewProps {
  lecture: Lecture;
  onBack: () => void;
  onUpdateCardMastery: (cardId: string, mastered: boolean, difficulty?: 'easy' | 'medium' | 'hard') => void;
  onResetProgress: () => void;
  onDeleteLecture: (id: string) => void;
  onAddExtraCards: (newCards: Flashcard[]) => void;
}

export const LectureView: React.FC<LectureViewProps> = ({
  lecture,
  onBack,
  onUpdateCardMastery,
  onResetProgress,
  onDeleteLecture,
  onAddExtraCards,
}) => {
  const [activeTab, setActiveTab] = useState<'summary' | 'notes' | 'flashcards' | 'chat'>('summary');
  const [showVideoPlayer, setShowVideoPlayer] = useState(true);
  const [showExportModal, setShowExportModal] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const totalCards = lecture.flashcards.length;
  const masteredCards = lecture.flashcards.filter((c) => c.mastered).length;

  const handleCopySummary = () => {
    const text = `Executive Summary for ${lecture.title}:\n\n${lecture.summary}\n\nKey Takeaways:\n${lecture.keyTakeaways.map((k) => `• ${k}`).join('\n')}`;
    navigator.clipboard.writeText(text);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Top Header Navigation */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 rounded-full bg-white hover:bg-gray-100 text-gray-700 transition-colors border border-gray-200 cursor-pointer shadow-xs"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100 flex items-center gap-1">
                <Languages className="w-3 h-3 text-indigo-600" />
                Language: {lecture.detectedLanguage}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-amber-50 text-amber-700 border border-amber-200">
                {lecture.category || 'General'}
              </span>
              {lecture.difficultyLevel && (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-gray-100 text-gray-700 border border-gray-200">
                  {lecture.difficultyLevel}
                </span>
              )}
            </div>

            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 leading-tight">
              {lecture.title}
            </h1>
          </div>
        </div>

        {/* Action Toolbar */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <button
            onClick={() => setShowExportModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white hover:bg-gray-50 text-gray-700 text-xs font-semibold border border-gray-200 transition-colors cursor-pointer shadow-xs"
          >
            <Download className="w-4 h-4 text-indigo-600" />
            <span>Export</span>
          </button>

          <a
            href={lecture.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold border border-red-200 transition-colors"
          >
            <Youtube className="w-4 h-4 text-red-500" />
            <span className="hidden sm:inline">Watch on YouTube</span>
            <ExternalLink className="w-3 h-3 ml-0.5" />
          </a>

          <button
            onClick={() => {
              if (confirm('Are you sure you want to remove this lecture from your library?')) {
                onDeleteLecture(lecture.id);
                onBack();
              }
            }}
            className="p-2 rounded-full bg-white hover:bg-red-50 text-gray-400 hover:text-red-600 border border-gray-200 transition-colors cursor-pointer shadow-xs"
            title="Delete lecture"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Embedded YouTube Video Accordion */}
      {lecture.youtubeId && (
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs">
          <div
            onClick={() => setShowVideoPlayer(!showVideoPlayer)}
            className="p-3.5 bg-gray-50 border-b border-gray-200 flex items-center justify-between cursor-pointer hover:bg-gray-100/80 transition-colors"
          >
            <div className="flex items-center gap-2 text-xs font-semibold text-gray-800">
              <Youtube className="w-4 h-4 text-red-500" />
              <span>Embedded YouTube Lecture Video</span>
              <span className="text-[10px] text-gray-500 font-normal">({lecture.channelTitle || 'YouTube'})</span>
            </div>

            <button className="text-gray-500 hover:text-gray-800 text-xs flex items-center gap-1">
              <span>{showVideoPlayer ? 'Hide Player' : 'Show Player'}</span>
              {showVideoPlayer ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>

          {showVideoPlayer && (
            <div className="relative aspect-video max-h-[380px] w-full bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${lecture.youtubeId}?autoplay=0&rel=0`}
                title={lecture.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          )}
        </div>
      )}

      {/* Main Tab Navigation */}
      <div className="flex items-center gap-2 border-b border-gray-200 pb-2 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveTab('summary')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
            activeTab === 'summary'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'bg-white text-gray-600 hover:text-gray-900 hover:bg-gray-100 border border-gray-200'
          }`}
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Executive Summary & Takeaways</span>
        </button>

        <button
          onClick={() => setActiveTab('notes')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
            activeTab === 'notes'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'bg-white text-gray-600 hover:text-gray-900 hover:bg-gray-100 border border-gray-200'
          }`}
        >
          <BookOpen className="w-4 h-4 text-indigo-200" />
          <span>Clean Lecture Notes</span>
        </button>

        <button
          onClick={() => setActiveTab('flashcards')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
            activeTab === 'flashcards'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'bg-white text-gray-600 hover:text-gray-900 hover:bg-gray-100 border border-gray-200'
          }`}
        >
          <Layers className="w-4 h-4 text-purple-200" />
          <span>Flashcard Trainer ({masteredCards}/{totalCards})</span>
        </button>

        <button
          onClick={() => setActiveTab('chat')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
            activeTab === 'chat'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'bg-white text-gray-600 hover:text-gray-900 hover:bg-gray-100 border border-gray-200'
          }`}
        >
          <Bot className="w-4 h-4 text-emerald-300" />
          <span>Ask AI Study Assistant</span>
        </button>
      </div>

      {/* TAB CONTENT 1: Executive Summary & Takeaways */}
      {activeTab === 'summary' && (
        <div className="space-y-6">
          
          {/* Executive Summary Card */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-xs relative">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-600 uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Executive Summary</span>
              </div>

              <button
                onClick={handleCopySummary}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-medium border border-gray-200 transition-colors"
              >
                {copiedSummary ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-gray-500" />}
                <span>{copiedSummary ? 'Copied' : 'Copy Summary'}</span>
              </button>
            </div>

            <p className="text-gray-700 text-sm leading-relaxed mb-6">
              {lecture.summary}
            </p>

            {lecture.targetAudience && (
              <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200 text-xs text-gray-700 flex items-center gap-2">
                <span className="font-semibold text-indigo-700">Target Audience / Level:</span>
                <span>{lecture.targetAudience}</span>
              </div>
            )}
          </div>

          {/* Key Takeaways Grid */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-xs">
            <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-indigo-600" />
              <span>Core Key Takeaways & Thesis Points</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {lecture.keyTakeaways.map((takeaway, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-700 leading-relaxed flex items-start gap-3"
                >
                  <span className="w-6 h-6 rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-100 font-semibold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span>{takeaway}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT 2: Clean Lecture Notes */}
      {activeTab === 'notes' && (
        <LectureNotesMarkdown
          markdown={lecture.lectureNotesMarkdown}
          title={lecture.title}
        />
      )}

      {/* TAB CONTENT 3: Flashcard Deck */}
      {activeTab === 'flashcards' && (
        <FlashcardDeck
          lecture={lecture}
          onUpdateCardMastery={onUpdateCardMastery}
          onResetProgress={onResetProgress}
          onAddExtraCards={onAddExtraCards}
        />
      )}

      {/* TAB CONTENT 4: Ask AI Tutor Chat */}
      {activeTab === 'chat' && (
        <StudyChat lecture={lecture} />
      )}

      {/* Export Modal */}
      <ExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        lecture={lecture}
      />
    </div>
  );
};
