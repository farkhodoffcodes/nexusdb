import React from 'react';
import { Table } from '../types';
import { Network, Database, Key } from 'lucide-react';

interface SchemaDesignerProps {
  tables: Table[];
}

const SchemaDesigner: React.FC<SchemaDesignerProps> = ({ tables }) => {
  return (
    <div className="h-full bg-black overflow-auto relative p-8 bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:20px_20px]">
        <div className="absolute top-0 left-0 p-6 z-10">
             <h2 className="text-xl font-bold text-white flex items-center gap-2 font-mono tracking-tighter">
                 <Network size={20} />
                 <span>SCHEMA_MAP</span>
             </h2>
        </div>

        <div className="flex flex-wrap gap-16 mt-12 justify-center">
            {tables.map(table => (
                <div key={table.name} className="w-64 bg-black border border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] flex flex-col relative group">
                    {/* Header */}
                    <div className="bg-white p-2 border-b border-black flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                            <Database size={12} className="text-black" />
                            <span className="font-bold text-black font-mono text-sm uppercase">{table.name}</span>
                        </div>
                    </div>
                    {/* Columns */}
                    <div className="p-4 space-y-2">
                        {table.columns.map(col => (
                            <div key={col.name} className="flex items-center justify-between text-xs font-mono">
                                <div className="flex items-center space-x-2">
                                    {col.primaryKey ? (
                                        <Key size={10} className="text-white fill-white" />
                                    ) : (
                                        <div className="w-2.5" />
                                    )}
                                    <span className={col.primaryKey ? 'text-white font-bold' : 'text-neutral-400'}>
                                        {col.name}
                                    </span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <span className="text-[10px] text-neutral-600 uppercase">{col.type}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                    {/* Footer Stats */}
                    <div className="mt-auto border-t border-neutral-800 p-1.5 text-center bg-neutral-900">
                        <span className="text-[10px] text-neutral-500 font-mono">{table.rows.length} ROWS</span>
                    </div>
                    
                    {/* Connector Dots (Visual only) */}
                    <div className="absolute top-1/2 -right-1 w-2 h-2 bg-white rounded-full"></div>
                    <div className="absolute top-1/2 -left-1 w-2 h-2 bg-white rounded-full"></div>
                </div>
            ))}
        </div>
    </div>
  );
};

export default SchemaDesigner;