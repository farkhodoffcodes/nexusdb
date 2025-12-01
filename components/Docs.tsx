import React from 'react';
import { Code, Terminal, Layers } from 'lucide-react';

const Docs: React.FC = () => {
  return (
    <div className="p-10 max-w-5xl mx-auto text-neutral-300 space-y-12 animate-fade-in font-mono bg-black min-h-screen">
      {/* Header */}
      <div className="border-b border-neutral-800 pb-8">
        <h1 className="text-4xl font-bold text-white mb-2 tracking-tighter">DOCUMENTATION</h1>
        <p className="text-sm text-neutral-500">MANUAL // V1.0</p>
      </div>

      {/* Architecture */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3 text-white border-b border-neutral-800 pb-2 w-max">
          <Layers size={20} />
          <h2 className="text-lg font-bold">ARCHITECTURE</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-neutral-800">
            <div className="bg-black p-6 border-r border-neutral-800 text-center">
              <div className="text-white font-bold mb-2">INTERFACE</div>
              <div className="text-[10px] text-neutral-500">REACT / TAILWIND</div>
            </div>
            <div className="bg-neutral-900 p-6 border-r border-neutral-800 text-center">
              <div className="text-white font-bold mb-2">ENGINE</div>
              <div className="text-[10px] text-neutral-500">WASM / TS</div>
            </div>
            <div className="bg-black p-6 text-center">
              <div className="text-white font-bold mb-2">STORAGE</div>
              <div className="text-[10px] text-neutral-500">INDEXEDDB</div>
            </div>
        </div>
      </section>

      {/* CLI Tool */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3 text-white border-b border-neutral-800 pb-2 w-max">
          <Terminal size={20} />
          <h2 className="text-lg font-bold">CLI COMMANDS</h2>
        </div>
        
        <div className="bg-black border border-neutral-800 p-6 text-xs space-y-4">
          <div>
              <div className="text-neutral-500 mb-1"># Query Data</div>
              <div className="text-white bg-neutral-900 p-2 border-l-2 border-white">SELECT * FROM users WHERE role = 'admin';</div>
          </div>
          
          <div>
              <div className="text-neutral-500 mb-1"># Insert Record</div>
              <div className="text-white bg-neutral-900 p-2 border-l-2 border-white">INSERT INTO products (name) VALUES ('Tablet');</div>
          </div>
        </div>
      </section>

      {/* Integration */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3 text-white border-b border-neutral-800 pb-2 w-max">
          <Code size={20} />
          <h2 className="text-lg font-bold">SDK USAGE</h2>
        </div>
        
        <div className="bg-neutral-900 p-6 border border-neutral-800">
<pre className="text-xs text-neutral-400">
<span className="text-white">import</span> {'{ db }'} <span className="text-white">from</span> 'nexus-db';

<span className="text-neutral-600">// Async execution</span>
<span className="text-white">const</span> res = <span className="text-white">await</span> db.query("SELECT * FROM logs");
</pre>
        </div>
      </section>
    </div>
  );
};

export default Docs;