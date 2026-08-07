import React, { useState } from 'react';
import Markdown from 'react-markdown';
import { Copy, Check, Search, FileText, Code2, Terminal } from 'lucide-react';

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
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs">
      {/* Action Bar */}
      <div className="p-4 bg-gray-50/80 border-b border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-gray-800">
          <FileText className="w-4 h-4 text-indigo-600" />
          <span>Structured Lecture Notes & Formulas</span>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          {/* Search inside notes */}
          <div className="relative flex-1 sm:w-48">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Find in notes or formulas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white text-gray-900 text-xs pl-8 pr-3 py-1.5 rounded-lg border border-gray-200 focus:outline-none focus:border-indigo-500 placeholder:text-gray-400"
            />
          </div>

          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white hover:bg-gray-100 text-gray-700 text-xs font-medium border border-gray-200 transition-colors cursor-pointer shrink-0 shadow-xs"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-600">Copied Notes!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-gray-500" />
                <span>Copy Markdown</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Markdown Content Area */}
      <div className="p-6 sm:p-8 text-gray-800 text-sm leading-relaxed overflow-x-auto selection:bg-indigo-500/20">
        <div className="markdown-body max-w-none space-y-4">
          <Markdown
            components={{
              h1: ({ children }) => (
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900 border-b border-gray-200 pb-2.5 mt-6 mb-4 flex items-center gap-2">
                  <span className="w-2 h-6 bg-indigo-600 rounded-full inline-block" />
                  {children}
                </h1>
              ),
              h2: ({ children }) => (
                <h2 className="text-base sm:text-lg font-bold text-indigo-900 mt-6 mb-3 pb-1.5 border-b border-indigo-100 flex items-center gap-2">
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3 className="text-sm sm:text-base font-semibold text-gray-900 mt-4 mb-2">
                  {children}
                </h3>
              ),
              p: ({ children }) => (
                <p className="text-gray-700 leading-relaxed my-2">
                  {children}
                </p>
              ),
              ul: ({ children }) => (
                <ul className="list-disc list-inside space-y-1.5 my-3 text-gray-700 pl-2">
                  {children}
                </ul>
              ),
              ol: ({ children }) => (
                <ol className="list-decimal list-inside space-y-1.5 my-3 text-gray-700 pl-2">
                  {children}
                </ol>
              ),
              blockquote: ({ children }) => (
                <blockquote className="border-l-4 border-indigo-500 bg-indigo-50/50 p-3.5 rounded-r-xl my-4 text-indigo-950 font-medium italic">
                  {children}
                </blockquote>
              ),
              code: ({ children, className }) => {
                const isBlock = className || (typeof children === 'string' && children.includes('\n'));
                if (isBlock) {
                  return (
                    <div className="my-3 rounded-xl bg-gray-900 text-gray-100 p-4 font-mono text-xs overflow-x-auto relative border border-gray-800 shadow-xs group">
                      <div className="flex items-center justify-between pb-2 mb-2 border-b border-gray-800 text-[10px] text-gray-400 uppercase tracking-wider">
                        <span className="flex items-center gap-1.5">
                          <Terminal className="w-3 h-3 text-indigo-400" /> Formula / Code / Shortcut Syntax
                        </span>
                      </div>
                      <code>{children}</code>
                    </div>
                  );
                }
                return (
                  <code className="bg-indigo-50 text-indigo-800 font-mono text-xs px-1.5 py-0.5 rounded border border-indigo-100 font-semibold">
                    {children}
                  </code>
                );
              },
              strong: ({ children }) => (
                <strong className="font-bold text-gray-900 bg-amber-50/80 px-1 rounded border border-amber-100">
                  {children}
                </strong>
              ),
              table: ({ children }) => (
                <div className="overflow-x-auto my-4 border border-gray-200 rounded-xl shadow-xs">
                  <table className="w-full text-xs text-left text-gray-700">
                    {children}
                  </table>
                </div>
              ),
              th: ({ children }) => (
                <th className="bg-gray-100 px-4 py-2.5 font-semibold text-gray-900 border-b border-gray-200">
                  {children}
                </th>
              ),
              td: ({ children }) => (
                <td className="px-4 py-2.5 border-b border-gray-100">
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
