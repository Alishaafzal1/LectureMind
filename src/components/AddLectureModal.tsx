import React, { useState } from 'react';
import { X, Youtube, Languages, Sparkles, AlertCircle, Loader2, FileText, Settings2, CheckCircle2 } from 'lucide-react';
import { extractYouTubeId, isValidYouTubeUrl } from '../utils/youtube';
import { ProcessingOptions, Lecture } from '../types';

interface AddLectureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLectureCreated: (lecture: Lecture) => void;
}

const SUPPORTED_LANGUAGES = [
  { code: 'English', label: '🇺🇸 English' },
  { code: 'Spanish', label: '🇪🇸 Spanish (Español)' },
  { code: 'French', label: '🇫🇷 French (Français)' },
  { code: 'German', label: '🇩🇪 German (Deutsch)' },
  { code: 'Japanese', label: '🇯🇵 Japanese (日本語)' },
  { code: 'Hindi', label: '🇮🇳 Hindi (हिंदी)' },
  { code: 'Mandarin', label: '🇨🇳 Mandarin (中文)' },
  { code: 'Arabic', label: '🇸🇦 Arabic (العربية)' },
  { code: 'Portuguese', label: '🇧🇷 Portuguese (Português)' },
  { code: 'Roman Urdu', label: 'Roman Urdu (Latin letters only)' },
];

export const AddLectureModal: React.FC<AddLectureModalProps> = ({
  isOpen,
  onClose,
  onLectureCreated,
}) => {
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [customTranscript, setCustomTranscript] = useState('');
  const [showTranscriptInput, setShowTranscriptInput] = useState(false);
  const [options, setOptions] = useState<ProcessingOptions>({
    targetLanguage: 'English',
    focusArea: 'comprehensive',
    flashcardCount: 10,
    includeTimestamps: true,
  });

  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleUrlChange = (val: string) => {
    setYoutubeUrl(val);
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const videoId = extractYouTubeId(youtubeUrl);
    if (!videoId && !customTranscript.trim()) {
      setError('Please provide a valid YouTube URL or paste lecture transcript text.');
      return;
    }

    setIsLoading(true);
    setLoadingStep('Fetching YouTube video information...');

    try {
      // Step 1: Get YouTube metadata
      let videoTitle = 'YouTube Lecture';
      let channelTitle = 'Creator';
      let thumbnailUrl = videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : '';

      if (videoId) {
        try {
          const infoRes = await fetch('/api/youtube-info', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ videoId, youtubeUrl }),
          });
          if (infoRes.ok) {
            const infoData = await infoRes.json();
            videoTitle = infoData.title || videoTitle;
            channelTitle = infoData.channelTitle || channelTitle;
            thumbnailUrl = infoData.thumbnailUrl || thumbnailUrl;
          }
        } catch (e) {
          console.warn('oEmbed info fetch failed, continuing:', e);
        }
      }

      // Step 2: Call Gemini Generation endpoint
      setLoadingStep('Analyzing video context & language with Gemini AI...');
      setTimeout(() => setLoadingStep('Extracting key concepts & generating lecture notes...'), 2500);
      setTimeout(() => setLoadingStep('Creating automated interactive flashcards...'), 5000);

      const genRes = await fetch('/api/generate-lecture', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          youtubeUrl: videoUrlFormatted(youtubeUrl, videoId),
          videoId: videoId || 'custom-lecture',
          videoTitle,
          customTranscript: customTranscript.trim() || undefined,
          options,
        }),
      });

      if (!genRes.ok) {
        const errData = await genRes.json();
        throw new Error(errData.details || errData.error || 'Failed to process lecture.');
      }

      const genData = await genRes.json();

      const newLecture: Lecture = {
        id: `lecture-${Date.now()}`,
        title: genData.title || videoTitle,
        youtubeUrl: videoUrlFormatted(youtubeUrl, videoId),
        youtubeId: videoId || '',
        channelTitle,
        thumbnailUrl: thumbnailUrl || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80',
        detectedLanguage: genData.detectedLanguage || 'English',
        outputLanguage: genData.outputLanguage || options.targetLanguage,
        category: genData.category || 'General',
        createdAt: Date.now(),
        summary: genData.summary || 'Summary unavailable',
        targetAudience: genData.targetAudience,
        difficultyLevel: genData.difficultyLevel || 'Intermediate',
        keyTakeaways: genData.keyTakeaways || [],
        lectureNotesMarkdown: genData.lectureNotesMarkdown || '',
        flashcards: genData.flashcards || [],
        suggestedQuestions: genData.suggestedQuestions || [],
      };

      onLectureCreated(newLecture);
      onClose();
      // Reset form state
      setYoutubeUrl('');
      setCustomTranscript('');
      setError(null);
    } catch (err: any) {
      console.error('Error adding lecture:', err);
      setError(err.message || 'An unexpected error occurred while analyzing the lecture. Please try again.');
    } finally {
      setIsLoading(false);
      setLoadingStep('');
    }
  };

  function videoUrlFormatted(rawUrl: string, vidId: string | null): string {
    if (vidId) return `https://www.youtube.com/watch?v=${vidId}`;
    return rawUrl || 'https://youtube.com';
  }

  const detectedVideoId = extractYouTubeId(youtubeUrl);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/40 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white border border-gray-200 text-gray-900 rounded-2xl w-full max-w-2xl shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-100 bg-white">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600">
              <Youtube className="w-6 h-6 text-red-500" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-gray-900">Add YouTube Video / Lecture</h2>
              <p className="text-xs text-gray-500">AI will generate summary, clean notes, key points & flashcards in any language</p>
            </div>
          </div>
          <button
            onClick={onClose}
            disabled={isLoading}
            className="p-1.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 flex-1">
          {error && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* YouTube URL Input */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
              YouTube Video URL or Video ID <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                <Youtube className="w-5 h-5 text-red-500" />
              </div>
              <input
                type="text"
                placeholder="https://www.youtube.com/watch?v=... or https://youtu.be/..."
                value={youtubeUrl}
                onChange={(e) => handleUrlChange(e.target.value)}
                disabled={isLoading}
                className="w-full bg-gray-50 text-gray-900 text-sm pl-11 pr-10 py-3 rounded-xl border border-gray-200 focus:outline-none focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder:text-gray-400"
              />
              {detectedVideoId && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-emerald-700 font-medium flex items-center gap-1 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Valid ID
                </div>
              )}
            </div>
          </div>

          {/* Optional Video Thumbnail Preview */}
          {detectedVideoId && (
            <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl border border-gray-200">
              <img
                src={`https://img.youtube.com/vi/${detectedVideoId}/hqdefault.jpg`}
                alt="YouTube Preview"
                className="w-24 h-14 object-cover rounded-lg border border-gray-200 shrink-0"
              />
              <div className="text-xs">
                <p className="text-gray-900 font-medium">Detected Video ID: <code className="text-indigo-600 bg-gray-200 px-1.5 py-0.5 rounded">{detectedVideoId}</code></p>
                <p className="text-gray-500 mt-0.5">Gemini will analyze video content or transcript and extract study notes.</p>
              </div>
            </div>
          )}

          {/* Optional Transcript / Custom Notes Toggle */}
          <div>
            <button
              type="button"
              onClick={() => setShowTranscriptInput(!showTranscriptInput)}
              className="text-xs text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1.5 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{showTranscriptInput ? 'Hide optional transcript input' : '+ Add optional text transcript or custom notes'}</span>
            </button>

            {showTranscriptInput && (
              <div className="mt-2.5">
                <textarea
                  rows={4}
                  placeholder="Paste lecture transcript, closed captions, or textbook notes here if available..."
                  value={customTranscript}
                  onChange={(e) => setCustomTranscript(e.target.value)}
                  disabled={isLoading}
                  className="w-full bg-gray-50 text-gray-900 text-xs p-3 rounded-xl border border-gray-200 focus:outline-none focus:bg-white focus:border-indigo-500 placeholder:text-gray-400"
                />
              </div>
            )}
          </div>

          {/* Configuration Grid */}
          <div className="p-4 bg-gray-50/80 rounded-xl border border-gray-200 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
              <Settings2 className="w-4 h-4 text-indigo-600" />
              <span>Output & Study Options</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              {/* Output Language */}
              <div>
                <label className="block text-gray-600 font-medium mb-1.5 flex items-center gap-1">
                  <Languages className="w-3.5 h-3.5 text-indigo-600" /> Target Output Language
                </label>
                <select
                  value={options.targetLanguage}
                  onChange={(e) => setOptions({ ...options, targetLanguage: e.target.value })}
                  disabled={isLoading}
                  className="w-full bg-white text-gray-900 text-xs p-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-indigo-500"
                >
                  {SUPPORTED_LANGUAGES.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Study Focus */}
              <div>
                <label className="block text-gray-600 font-medium mb-1.5">Study Focus</label>
                <select
                  value={options.focusArea}
                  onChange={(e) => setOptions({ ...options, focusArea: e.target.value as any })}
                  disabled={isLoading}
                  className="w-full bg-white text-gray-900 text-xs p-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-indigo-500 font-medium"
                >
                  <option value="comprehensive">📊 Excel / Software Formulas, Shortcuts & Pro-Tips</option>
                  <option value="comprehensive">📚 Comprehensive (Detailed Notes + Concepts)</option>
                  <option value="exam_prep">🎯 Exam Prep (High Yield Definitions & Formulas)</option>
                  <option value="quick_summary">⚡ Quick Summary & Key Takeaways</option>
                  <option value="key_concepts">💡 Core Principles & Definitions</option>
                </select>
              </div>

              {/* Flashcard Count */}
              <div>
                <label className="block text-gray-600 font-medium mb-1.5">Flashcard Quantity</label>
                <select
                  value={options.flashcardCount}
                  onChange={(e) => setOptions({ ...options, flashcardCount: parseInt(e.target.value) })}
                  disabled={isLoading}
                  className="w-full bg-white text-gray-900 text-xs p-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-indigo-500"
                >
                  <option value={5}>5 Flashcards (Quick)</option>
                  <option value={10}>10 Flashcards (Standard)</option>
                  <option value={15}>15 Flashcards (Thorough)</option>
                  <option value={20}>20 Flashcards (Deep Master)</option>
                </select>
              </div>

              {/* Category */}
              <div className="flex items-center pt-5">
                <span className="text-gray-500 text-xs">
                  ✨ Gemini will automatically categorize, format formulas, and generate clean notes.
                </span>
              </div>
            </div>
          </div>

          {/* Loading Progress State */}
          {isLoading && (
            <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-900 text-xs flex items-center gap-3">
              <Loader2 className="w-5 h-5 text-indigo-600 animate-spin shrink-0" />
              <div>
                <p className="font-semibold text-indigo-900">{loadingStep || 'Processing lecture...'}</p>
                <p className="text-indigo-600 text-[11px] mt-0.5">Gemini AI is analyzing multilingual context & structuring flashcards.</p>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              disabled={isLoading}
              className="px-4 py-2.5 rounded-full text-xs font-medium bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs transition-all cursor-pointer disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Analyzing Video...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Generate Lecture Study Pack</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
