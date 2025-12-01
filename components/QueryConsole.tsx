import React, { useState } from 'react';
import { Table, QueryResult } from '../types';
import { db } from '../services/localDb';
import { generateSqlFromText, explainQueryResult } from '../services/geminiService';
import { Play, Sparkles, AlertCircle, Terminal as TerminalIcon, ChevronRight } from 'lucide-react';

interface QueryConsoleProps {
  tables: Table[];
}

const QueryConsole: React.FC<QueryConsoleProps> = ({ tables }) => {
  const [query, setQuery] = useState('SELECT * FROM users LIMIT 5');
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState<QueryResult | null>(null);
  const [activeTab, setActiveTab] = useState<'sql' | 'ai'>('sql');
  const [isLoading, setIsLoading] = useState(false);
  const [aiInsight, setAiInsight] = useState('');

  const executeQuery = async () => {
    setIsLoading(true);
    setAiInsight('');
    
    try {
        const res = await db.executeQuery(query);
        setResult(res);

        if (res.success && res.rows.length > 0) {
            explainQueryResult(query, res.rows.length, res.rows.slice(0, 3))
                .then(setAiInsight);
        }

    } catch (err: any) {
        setResult({
            columns: [],
            rows: [],
            executionTimeMs: 0,
            success: false,
            message: err.message
        });
    } finally {
        setIsLoading(false);
    }
  };

  const handleAiGenerate = async () => {
    if (!prompt.trim()) return;
    setIsLoading(true);
    try {
        const response = await generateSqlFromText(prompt, tables);
        setQuery(response.sql);
        setActiveTab('sql');
    } catch (e) {
        console.error(e);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="flex h-full flex-col bg-black font-mono">
      {/* Top Bar */}
      <div className="h-12 border-b border-neutral-800 flex items-center justify-between px-4 bg-black">
         <div className="flex space-x-1 bg-neutral-900 p-1 rounded-sm">
             <button 
                onClick={() => setActiveTab('sql')}
                className={`px-4 py-1 text-xs ${activeTab === 'sql' ? 'bg-white text-black font-bold' : 'text-neutral-500 hover:text-white'}`}
             >
                TERM_SQL
             </button>
             <button 
                onClick={() => setActiveTab('ai')}
                className={`px-4 py-1 text-xs ${activeTab === 'ai' ? 'bg-white text-black font-bold' : 'text-neutral-500 hover:text-white'}`}
             >
                AI_PROMPT
             </button>
         </div>
         <button 
            onClick={executeQuery}
            disabled={isLoading}
            className={`flex items-center space-x-2 px-4 py-1.5 bg-white text-black text-xs font-bold hover:bg-neutral-300 ${isLoading ? 'opacity-50' : ''}`}
         >
             <Play size={10} fill="currentColor" />
             <span>{isLoading ? 'EXECUTING...' : 'RUN'}</span>
         </button>
      </div>

      {/* Editor Area */}
      <div className="h-2/5 flex flex-col relative border-b border-neutral-800">
          {activeTab === 'sql' ? (
              <div className="flex-1 relative bg-black">
                  <div className="absolute top-4 left-4 text-neutral-600 select-none">
                    <ChevronRight size={16} />
                  </div>
                  <textarea
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full h-full bg-black text-white p-4 pl-10 font-mono text-sm resize-none focus:outline-none leading-relaxed placeholder:text-neutral-800"
                    spellCheck={false}
                    placeholder="Enter SQL command..."
                  />
              </div>
          ) : (
              <div className="flex-1 bg-black p-8 flex flex-col items-center justify-center">
                  <div className="w-full max-w-2xl text-center">
                      <div className="relative">
                            <textarea 
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="Describe your query in natural language..."
                                className="w-full bg-neutral-900 border border-neutral-700 p-4 text-white focus:outline-none focus:border-white min-h-[100px] text-sm font-mono"
                            />
                            <button 
                                onClick={handleAiGenerate}
                                disabled={isLoading || !prompt}
                                className="mt-4 border border-white text-white px-6 py-2 text-xs font-bold hover:bg-white hover:text-black transition-colors uppercase tracking-widest"
                            >
                                {isLoading ? 'PROCESSING...' : 'GENERATE SQL'}
                            </button>
                      </div>
                  </div>
              </div>
          )}
      </div>

      {/* Results Area */}
      <div className="flex-1 flex flex-col overflow-hidden bg-black">
          <div className="px-4 py-2 bg-neutral-900 border-b border-neutral-800 flex items-center justify-between shrink-0">
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">STDOUT</span>
              {result && (
                  <div className="flex items-center space-x-4">
                      {aiInsight && (
                          <div className="flex items-center space-x-2 text-[10px] text-white border border-neutral-700 px-2 py-0.5">
                              <Sparkles size={10} />
                              <span>{aiInsight}</span>
                          </div>
                      )}
                      <span className={`text-[10px] ${result.success ? 'text-neutral-300' : 'text-white bg-red-900 px-1'}`}>
                          {result.message}
                      </span>
                      <span className="text-[10px] text-neutral-500">
                          {result.executionTimeMs}ms
                      </span>
                  </div>
              )}
          </div>
          
          <div className="flex-1 overflow-auto p-0 font-mono">
              {!result ? (
                  <div className="h-full flex flex-col items-center justify-center text-neutral-700">
                      <TerminalIcon size={32} className="mb-4 opacity-20" />
                      <p className="text-xs">WAITING FOR INPUT...</p>
                  </div>
              ) : result.success ? (
                  result.rows.length > 0 ? (
                    <table className="w-full text-left border-collapse text-xs">
                        <thead className="bg-neutral-900 sticky top-0">
                            <tr>
                                {result.columns.map(col => (
                                    <th key={col} className="py-2 px-4 font-normal text-neutral-500 border-b border-r border-neutral-800 last:border-r-0">
                                        {col}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-900">
                            {result.rows.map((row, idx) => (
                                <tr key={idx} className="hover:bg-neutral-900">
                                    {result.columns.map(col => (
                                        <td key={col} className="py-2 px-4 text-neutral-300 border-r border-neutral-900 last:border-r-0 whitespace-nowrap">
                                            {String(row[col])}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                  ) : (
                    <div className="p-8 text-center text-neutral-500 text-xs">
                        <p>[SUCCESS] NO DATA RETURNED</p>
                    </div>
                  )
              ) : (
                  <div className="p-4 text-white bg-neutral-900 h-full text-xs">
                      <div className="flex items-start space-x-2">
                          <AlertCircle size={14} className="mt-0.5" />
                          <div>
                              <p className="font-bold mb-1">FATAL ERROR</p>
                              {result.message}
                          </div>
                      </div>
                  </div>
              )}
          </div>
      </div>
    </div>
  );
};

export default QueryConsole;