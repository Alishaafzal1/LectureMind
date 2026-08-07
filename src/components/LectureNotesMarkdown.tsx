import React, { useState } from 'react';
import Markdown from 'react-markdown';
import { Copy, Check, Search, BookOpen, FileText } from 'lucide-react';

interface LectureNotesMarkdownProps {
  markdown: string;
  title: string;
}

export const LectureNotesMarkdown: React.FC<LectureNotesMarkdownProps> = ({
  markdown,
  title,
}) => {
  const [copied, setCopied] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleCopy = () => {
    navigator.clipboard.writeText(markdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
      {/* Action Bar */}
      <div className="p-4 bg-slate-900/90 border-b border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
          <FileText className="w-4 h-4 text-indigo-400" />
          <span>Structured Lecture Notes</span>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          {/* Search inside notes */}
          <div className="relative flex-1 sm:w-48">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Find in notes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-800 text-slate-200 text-xs pl-8 pr-3 py-1.5 rounded-lg border border-slate-700 focus:outline-none focus:border-indigo-500 placeholder:text-slate-500"
            />
          </div>

          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium border border-slate-700 transition-colors cursor-pointer shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Markdown</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Markdown Content Area */}
      <div className="p-6 sm:p-8 text-slate-200 text-sm leading-relaxed overflow-x-auto selection:bg-indigo-500/30">
        <div className="markdown-body max-w-none space-y-4">
          <Markdown
            components={{
              h1: ({ children }) => (
                <h1 className="text-2xl font-bold text-white border-b border-slate-800 pb-2.5 mt-6 mb-4 flex items-center gap-2">
                  <span className="w-2 h-6 bg-indigo-500 rounded-full inline-block" />
                  {children}
                </h1>
              ),
              h2: ({ children }) => (
                <h2 className="text-lg font-bold text-indigo-300 mt-6 mb-3 pb-1 border-b border-slate-800/60">
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3 className="text-base font-semibold text-slate-200 mt-4 mb-2">
                  {children}
                </h3>
              ),
              p: ({ children }) => (
                <p className="text-slate-300 leading-relaxed my-2">
                  {children}
                </p>
              ),
              ul: ({ children }) => (
                <ul className="list-disc list-inside space-y-1.5 my-3 text-slate-300 pl-2">
                  {children}
                </ul>
              ),
              ol: ({ children }) => (
                <ol className="list-decimal list-inside space-y-1.5 my-3 text-slate-300 pl-2">
                  {children}
                </ol>
              ),
              blockquote: ({ children }) => (
                <blockquote className="border-l-4 border-indigo-500 bg-slate-800/50 p-3.5 rounded-r-xl my-4 text-indigo-200 font-medium italic">
                  {children}
                </blockquote>
              ),
              code: ({ children }) => (
                <code className="bg-slate-950 text-indigo-300 px-1.5 py-0.5 rounded font-mono text-xs border border-slate-800">
                  {children}
                </code>
              ),
              strong: ({ children }) => (
                <strong className="font-bold text-white bg-indigo-500/10 px-1 rounded">
                  {children}
                </strong>
              ),
              table: ({ children }) => (
                <div className="overflow-x-auto my-4 border border-slate-800 rounded-xl">
                  <table className="w-full text-xs text-left text-slate-300">
                    {children}
                  </table>
                </div>
              ),
              th: ({ children }) => (
                <th className="bg-slate-800/80 px-4 py-2.5 font-bold text-slate-200 border-b border-slate-700">
                  {children}
                </th>
              ),
              td: ({ children }) => (
                <td className="px-4 py-2 border-b border-slate-800/60">
                  {children}
                </td>
              ),
            }}
          >
            {markdown}
          </Markdown>
        </div>
      </div>
    </div>
  );
};
