import React, { useState } from 'react';
import { db } from '../services/localDb';
import { Shield, Lock, Download, Database, ToggleLeft, ToggleRight, Terminal } from 'lucide-react';

const Settings: React.FC = () => {
  const [config, setConfig] = useState(db.getConfig());
  const [backupJson, setBackupJson] = useState('');

  const handleToggleEncrypt = () => {
    const newConfig = { ...config, encryptionEnabled: !config.encryptionEnabled };
    setConfig(newConfig);
    db.saveConfig(newConfig);
  };

  const handleGenerateBackup = () => {
    setBackupJson(db.exportBackup());
  };

  const handleDownload = () => {
      const blob = new Blob([backupJson], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `nexus_backup_${Date.now()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-12 animate-fade-in font-mono text-white">
        <div className="border-b border-neutral-800 pb-4">
            <h2 className="text-2xl font-bold tracking-tighter">SYSTEM_CONFIG</h2>
            <p className="text-neutral-500 text-xs mt-1">Global Parameters</p>
        </div>

        {/* Security Section */}
        <div className="border border-neutral-800 bg-black">
            <div className="p-4 border-b border-neutral-800 bg-neutral-900">
                <div className="flex items-center space-x-2 font-bold text-sm uppercase">
                    <Shield size={14} />
                    <h3>Security Layer</h3>
                </div>
            </div>
            <div className="p-6 space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h4 className="font-bold text-sm">Encryption (AES-256)</h4>
                        <p className="text-xs text-neutral-500 mt-1">Encrypts LocalStorage data at rest.</p>
                    </div>
                    <button onClick={handleToggleEncrypt} className="text-white hover:text-neutral-300 transition-colors">
                        {config.encryptionEnabled ? <ToggleRight size={32} /> : <ToggleLeft size={32} className="text-neutral-600" />}
                    </button>
                </div>
                {config.encryptionEnabled && (
                    <div className="border border-white/20 p-3 flex items-start space-x-3 bg-white/5">
                        <Lock size={16} className="mt-0.5" />
                        <div>
                            <p className="text-xs font-bold">SECURE MODE ACTIVE</p>
                            <p className="text-[10px] text-neutral-400 mt-1">Keys managed by browser context.</p>
                        </div>
                    </div>
                )}
            </div>
        </div>

        {/* Maintenance Section */}
        <div className="border border-neutral-800 bg-black">
             <div className="p-4 border-b border-neutral-800 bg-neutral-900">
                <div className="flex items-center space-x-2 font-bold text-sm uppercase">
                    <Database size={14} />
                    <h3>Data Retention</h3>
                </div>
            </div>
            <div className="p-6 space-y-6">
                 <div className="flex items-center justify-between">
                    <div>
                        <h4 className="font-bold text-sm">Full Dump</h4>
                        <p className="text-xs text-neutral-500 mt-1">Generate JSON snapshot.</p>
                    </div>
                    <button 
                        onClick={handleGenerateBackup}
                        className="flex items-center space-x-2 px-4 py-2 bg-white text-black hover:bg-neutral-200 text-xs font-bold"
                    >
                        <Terminal size={12} />
                        <span>EXECUTE DUMP</span>
                    </button>
                </div>

                {backupJson && (
                    <div className="mt-4 bg-black border border-neutral-700 p-4">
                        <div className="flex justify-between items-center mb-2 border-b border-neutral-800 pb-2">
                             <span className="text-[10px] text-neutral-500">snapshot.json</span>
                             <button onClick={handleDownload} className="text-[10px] flex items-center space-x-1 text-white hover:underline">
                                 <Download size={10} />
                                 <span>DOWNLOAD</span>
                             </button>
                        </div>
                        <pre className="text-[10px] text-neutral-500 overflow-hidden h-20">
                            {backupJson.slice(0, 300)}...
                        </pre>
                    </div>
                )}
            </div>
        </div>
        
        <div className="text-center pt-12">
             <p className="text-[10px] text-neutral-700 uppercase">NexusDB Engine v1.0.4</p>
        </div>
    </div>
  );
};

export default Settings;