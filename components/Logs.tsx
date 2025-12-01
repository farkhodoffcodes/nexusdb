import React, { useEffect, useState } from 'react';
import { db } from '../services/localDb';
import { LogEntry } from '../types';
import { RefreshCcw, Trash, AlertTriangle, CheckCircle, Shield, Terminal } from 'lucide-react';

const Logs: React.FC = () => {
  const [logs, setLogs] = useState<LogEntry[]>([]);

  const loadLogs = () => {
    setLogs(db.getLogs());
  };

  useEffect(() => {
    loadLogs();
  }, []);

  const handleClear = () => {
    if(confirm("Clear all audit logs?")) {
        db.clearLogs();
        loadLogs();
    }
  }

  const getIcon = (action: LogEntry['action']) => {
      switch(action) {
          case 'ERROR': return <AlertTriangle size={14} className="text-white" />;
          case 'QUERY': return <Terminal size={14} className="text-neutral-400" />;
          case 'AUTH': return <Shield size={14} className="text-neutral-400" />;
          case 'SYSTEM': return <CheckCircle size={14} className="text-neutral-400" />;
          default: return <Terminal size={14} />;
      }
  }

  return (
    <div className="p-8 h-screen flex flex-col bg-black font-mono">
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-neutral-800 shrink-0">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tighter">SYSTEM LOGS</h1>
            <p className="text-xs text-neutral-500 mt-1">Audit Trail & Performance Metrics</p>
          </div>
          <div className="flex space-x-2">
              <button onClick={loadLogs} className="p-2 border border-neutral-800 hover:bg-white hover:text-black transition-colors text-white">
                  <RefreshCcw size={14} />
              </button>
              <button onClick={handleClear} className="p-2 border border-neutral-800 hover:bg-red-900 hover:text-white transition-colors text-neutral-500">
                  <Trash size={14} />
              </button>
          </div>
      </div>

      <div className="flex-1 overflow-auto border border-neutral-800 bg-black">
          <table className="w-full text-left text-xs">
              <thead className="bg-neutral-900 sticky top-0">
                  <tr>
                      <th className="p-3 font-normal text-neutral-500">TIMESTAMP</th>
                      <th className="p-3 font-normal text-neutral-500">TYPE</th>
                      <th className="p-3 font-normal text-neutral-500">DETAILS</th>
                      <th className="p-3 font-normal text-neutral-500 text-right">LATENCY</th>
                  </tr>
              </thead>
              <tbody className="divide-y divide-neutral-900">
                  {logs.map(log => (
                      <tr key={log.id} className="hover:bg-neutral-900/50 group">
                          <td className="p-3 text-neutral-500 whitespace-nowrap">
                              {new Date(log.timestamp).toLocaleTimeString()}
                          </td>
                          <td className="p-3">
                              <div className={`flex items-center space-x-2 w-max px-2 py-0.5 border ${log.action === 'ERROR' ? 'border-white bg-white text-black font-bold' : 'border-neutral-800 text-neutral-300'}`}>
                                  {getIcon(log.action)}
                                  <span>{log.action}</span>
                              </div>
                          </td>
                          <td className={`p-3 font-mono ${log.action === 'ERROR' ? 'text-white' : 'text-neutral-400'}`}>
                              {log.details}
                          </td>
                          <td className="p-3 text-right text-neutral-600">
                              {log.duration ? `${log.duration}ms` : '-'}
                          </td>
                      </tr>
                  ))}
                  {logs.length === 0 && (
                      <tr>
                          <td colSpan={4} className="p-8 text-center text-neutral-600">
                              NO LOGS FOUND
                          </td>
                      </tr>
                  )}
              </tbody>
          </table>
      </div>
    </div>
  );
};

export default Logs;