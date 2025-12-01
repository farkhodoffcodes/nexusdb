import React, { useState } from 'react';
import { Table } from '../types';
import { db } from '../services/localDb';
import { Search, Filter, Plus, Trash2, Save, X, Database, Upload, FileSpreadsheet } from 'lucide-react';

interface DataGridProps {
  tables: Table[];
  onRefresh: () => void;
}

const DataGrid: React.FC<DataGridProps> = ({ tables, onRefresh }) => {
  const [activeTableIdx, setActiveTableIdx] = useState(0);
  const [isAddingRow, setIsAddingRow] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [importContent, setImportContent] = useState('');
  const [importName, setImportName] = useState('');
  const [newRowData, setNewRowData] = useState<Record<string, any>>({});

  const activeTable = tables[activeTableIdx];

  const handleDelete = (rowIndex: number) => {
      if (confirm('Permanently delete this record?')) {
          db.deleteRow(activeTable.name, rowIndex);
          onRefresh();
      }
  };

  const handleAddRow = () => {
      const row = { ...newRowData };
      const idCol = activeTable.columns.find(c => c.name === 'id');
      if (idCol && !row.id) {
          const maxId = activeTable.rows.reduce((max, r) => Math.max(max, Number(r.id) || 0), 0);
          row.id = maxId + 1;
      }
      
      db.addRow(activeTable.name, row);
      setNewRowData({});
      setIsAddingRow(false);
      onRefresh();
  };

  const handleImport = () => {
    if (!importName || !importContent) return;
    const success = db.importCsv(importName, importContent);
    if (success) {
      setShowImportModal(false);
      setImportContent('');
      setImportName('');
      onRefresh();
      // Switch to new table (last one)
      setActiveTableIdx(tables.length); 
    } else {
      alert('Import failed. Check CSV format.');
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-black">
      {/* Sidebar */}
      <div className="w-64 bg-black border-r border-neutral-800 flex flex-col pt-6 shrink-0">
         <div className="px-4 mb-4">
            <h2 className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-3">Tables</h2>
            <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-600" size={12} />
                <input 
                    type="text" 
                    placeholder="Search..." 
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-sm py-1.5 pl-8 pr-3 text-xs text-white focus:outline-none focus:border-white placeholder:text-neutral-700 font-mono"
                />
            </div>
         </div>
         <div className="flex-1 overflow-y-auto">
             {tables.map((table, idx) => (
                 <button 
                    key={table.name}
                    onClick={() => { setActiveTableIdx(idx); setIsAddingRow(false); }}
                    className={`w-full text-left px-4 py-3 text-xs flex items-center justify-between group border-l-2 transition-all font-mono ${
                        idx === activeTableIdx ? 'bg-neutral-900 text-white border-white' : 'text-neutral-500 border-transparent hover:bg-neutral-900 hover:text-neutral-300'
                    }`}
                 >
                    <div className="flex items-center space-x-2">
                        <Database size={12} />
                        <span>{table.name}</span>
                    </div>
                    <span className="text-[10px] opacity-50">
                        {table.rows.length}
                    </span>
                 </button>
             ))}
         </div>
         <div className="p-4 border-t border-neutral-800">
            <button 
              onClick={() => setShowImportModal(true)}
              className="w-full flex items-center justify-center space-x-2 bg-neutral-900 hover:bg-white hover:text-black text-white border border-neutral-700 py-2 text-xs font-mono uppercase tracking-wide transition-colors"
            >
              <Upload size={12} />
              <span>Import CSV</span>
            </button>
         </div>
      </div>

      {/* Main View */}
      <div className="flex-1 flex flex-col bg-black overflow-hidden">
          {activeTable ? (
            <>
              {/* Toolbar */}
              <div className="h-14 border-b border-neutral-800 flex items-center justify-between px-6 bg-black shrink-0">
                  <div className="flex items-center space-x-4">
                      <h2 className="text-lg font-bold text-white font-mono tracking-tight">
                          {activeTable.name}
                      </h2>
                      <span className="text-xs text-neutral-500 font-mono border border-neutral-800 px-2 py-0.5">
                         READ/WRITE
                      </span>
                  </div>
                  <div className="flex items-center space-x-3">
                      <button className="flex items-center space-x-2 px-3 py-1.5 bg-black hover:bg-neutral-900 text-neutral-300 border border-neutral-700 text-xs transition-colors font-mono">
                          <Filter size={12} />
                          <span>FILTER</span>
                      </button>
                      <button 
                        onClick={() => setIsAddingRow(true)}
                        className="flex items-center space-x-2 px-3 py-1.5 bg-white hover:bg-neutral-200 text-black text-xs transition-colors font-bold font-mono"
                      >
                          <Plus size={12} />
                          <span>ADD RECORD</span>
                      </button>
                  </div>
              </div>

              {/* Table */}
              <div className="flex-1 overflow-auto bg-black">
                  <table className="w-full text-left border-collapse font-mono text-xs">
                      <thead className="bg-neutral-900 sticky top-0 z-10">
                          <tr>
                              <th className="py-2 px-4 border-b border-neutral-800 w-12 text-center text-neutral-500 font-normal">#</th>
                              {activeTable.columns.map((col) => (
                                  <th key={col.name} className="py-2 px-4 border-b border-r border-neutral-800 last:border-r-0 min-w-[120px] text-neutral-400 font-normal">
                                      <div className="flex items-center space-x-2">
                                          <span>{col.name}</span>
                                          <span className="text-[9px] text-neutral-600 uppercase border border-neutral-800 px-1">{col.type}</span>
                                          {col.primaryKey && <span className="text-white text-[9px]">PK</span>}
                                      </div>
                                  </th>
                              ))}
                              <th className="py-2 px-4 border-b border-neutral-800 w-10"></th>
                          </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-900">
                          {isAddingRow && (
                              <tr className="bg-neutral-900">
                                  <td className="py-2 px-4 text-center text-white">
                                      ➤
                                  </td>
                                  {activeTable.columns.map(col => (
                                      <td key={`new-${col.name}`} className="p-1 border-r border-neutral-800">
                                          <input 
                                            autoFocus={col.name !== 'id'}
                                            disabled={col.name === 'id'}
                                            placeholder={col.name === 'id' ? 'AUTO' : ''}
                                            className="w-full bg-black border border-neutral-700 text-white px-2 py-1 rounded-none focus:border-white focus:outline-none placeholder:text-neutral-700"
                                            onChange={(e) => setNewRowData({...newRowData, [col.name]: e.target.value})}
                                          />
                                      </td>
                                  ))}
                                  <td className="py-2 px-2 text-center flex items-center justify-center space-x-2">
                                      <button onClick={handleAddRow} className="text-white hover:text-neutral-300"><Save size={14}/></button>
                                      <button onClick={() => setIsAddingRow(false)} className="text-neutral-500 hover:text-white"><X size={14}/></button>
                                  </td>
                              </tr>
                          )}
                          {activeTable.rows.map((row, rowIdx) => (
                              <tr key={rowIdx} className="hover:bg-neutral-900 transition-colors group">
                                  <td className="py-2 px-4 text-neutral-600 text-center">
                                      {rowIdx + 1}
                                  </td>
                                  {activeTable.columns.map((col) => (
                                      <td key={`${rowIdx}-${col.name}`} className="py-2 px-4 text-neutral-300 border-r border-neutral-900 last:border-r-0 relative">
                                          {String(row[col.name])}
                                      </td>
                                  ))}
                                  <td className="py-2 px-2 text-center">
                                      <button 
                                        onClick={() => handleDelete(rowIdx)}
                                        className="text-neutral-600 hover:text-white opacity-0 group-hover:opacity-100 transition-all"
                                      >
                                          <Trash2 size={12} />
                                      </button>
                                  </td>
                              </tr>
                          ))}
                      </tbody>
                  </table>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-neutral-600">
              <Database size={48} className="mb-4 opacity-20" />
              <p className="font-mono text-sm">NO TABLE SELECTED</p>
            </div>
          )}
      </div>

      {/* Import Modal */}
      {showImportModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 backdrop-blur-sm">
          <div className="bg-black border border-white w-[500px] p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2 font-mono">
              <FileSpreadsheet size={18} /> IMPORT DATA (CSV)
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-neutral-400 mb-1">TABLE NAME</label>
                <input 
                  value={importName}
                  onChange={e => setImportName(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 p-2 text-white font-mono focus:outline-none focus:border-white text-sm"
                  placeholder="e.g. customers"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-neutral-400 mb-1">CSV CONTENT</label>
                <textarea 
                  value={importContent}
                  onChange={e => setImportContent(e.target.value)}
                  className="w-full h-40 bg-neutral-900 border border-neutral-700 p-2 text-white font-mono text-xs focus:outline-none focus:border-white"
                  placeholder="id,name,value&#10;1,Test,100"
                />
              </div>
              <div className="flex justify-end space-x-3 pt-2">
                <button 
                  onClick={() => setShowImportModal(false)}
                  className="px-4 py-2 text-xs font-mono text-neutral-400 hover:text-white"
                >
                  CANCEL
                </button>
                <button 
                  onClick={handleImport}
                  className="px-4 py-2 bg-white text-black text-xs font-mono font-bold hover:bg-neutral-200"
                >
                  PROCESS IMPORT
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataGrid;