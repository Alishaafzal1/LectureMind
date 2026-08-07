import React, { useState } from 'react';
import { X, Download, FileText, FileCode, Check, Copy } from 'lucide-react';
import { Lecture } from '../types';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  lecture: Lecture;
}

export const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose, lecture }) => {
  const [copiedType, setCopiedType] = useState<string | null>(null);

  if (!isOpen) return null;

  const downloadFile = (filename: string, content: string, contentType: string) => {
    const blob = new Blob([content], { type: contentType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleExportMarkdown = () => {
    const content = `# ${lecture.title}\n\nLanguage: ${lecture.detectedLanguage}\nCategory: ${lecture.category}\n\n## Executive Summary\n${lecture.summary}\n\n## Key Takeaways\n${lecture.keyTakeaways.map((k) => `- ${k}`).join('\n')}\n\n${lecture.lectureNotesMarkdown}`;
    const cleanTitle = lecture.title.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase();
    downloadFile(`${cleanTitle}_notes.md`, content, 'text/markdown');
  };

  const handleExportAnkiCsv = () => {
    // Anki CSV format: Front,Back,Hint
    const rows = [
      ['Question', 'Answer', 'Hint', 'Explanation'],
      ...lecture.flashcards.map((c) => [
        `"${c.question.replace(/"/g, '""')}"`,
        `"${c.answer.replace(/"/g, '""')}"`,
        `"${(c.hint || '').replace(/"/g, '""')}"`,
        `"${(c.explanation || '').replace(/"/g, '""')}"`,
      ]),
    ];
    const csvContent = rows.map((e) => e.join(',')).join('\n');
    const cleanTitle = lecture.title.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase();
    downloadFile(`${cleanTitle}_anki_cards.csv`, csvContent, 'text/csv');
  };

  const handleExportJson = () => {
    const data = JSON.stringify(lecture, null, 2);
    const cleanTitle = lecture.title.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase();
    downloadFile(`${cleanTitle}_study_pack.json`, data, 'application/json');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 text-slate-100 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-900/90">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Export Study Materials</h2>
              <p className="text-xs text-slate-400">Download notes or flashcards for offline review</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {/* Option 1: Markdown Notes */}
          <div className="p-4 bg-slate-800/60 rounded-xl border border-slate-700/70 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <FileText className="w-6 h-6 text-indigo-400 shrink-0" />
              <div>
                <h3 className="text-xs font-bold text-slate-200">Lecture Notes (.md)</h3>
                <p className="text-[11px] text-slate-400">Formatted markdown notes with summary and key takeaways</p>
              </div>
            </div>
            <button
              onClick={handleExportMarkdown}
              className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
            >
              Download
            </button>
          </div>

          {/* Option 2: Anki CSV Flashcards */}
          <div className="p-4 bg-slate-800/60 rounded-xl border border-slate-700/70 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <FileCode className="w-6 h-6 text-emerald-400 shrink-0" />
              <div>
                <h3 className="text-xs font-bold text-slate-200">Anki / Quizlet CSV Cards (.csv)</h3>
                <p className="text-[11px] text-slate-400">Formatted CSV ready to import directly into Anki or flashcard apps</p>
              </div>
            </div>
            <button
              onClick={handleExportAnkiCsv}
              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
            >
              Export CSV
            </button>
          </div>

          {/* Option 3: Full JSON */}
          <div className="p-4 bg-slate-800/60 rounded-xl border border-slate-700/70 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <FileCode className="w-6 h-6 text-amber-400 shrink-0" />
              <div>
                <h3 className="text-xs font-bold text-slate-200">Full Backup Data (.json)</h3>
                <p className="text-[11px] text-slate-400">Complete JSON bundle containing notes, flashcards, and metadata</p>
              </div>
            </div>
            <button
              onClick={handleExportJson}
              className="px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs font-semibold transition-colors cursor-pointer shrink-0"
            >
              Export JSON
            </button>
          </div>
        </div>

        <div className="p-4 bg-slate-900 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
