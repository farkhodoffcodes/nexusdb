
import React, { useState, useEffect } from 'react';
import { Hexagon, ChevronRight, Terminal, Check, Loader2 } from 'lucide-react';

interface OnboardingProps {
    onComplete: () => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
    const [step, setStep] = useState(0);
    const [terminalLines, setTerminalLines] = useState<string[]>([]);
    const [workspaceName, setWorkspaceName] = useState('');

    useEffect(() => {
        if (step === 1) {
            const checks = [
                'Initializing core modules...',
                'Mounting local storage persistence...',
                'Allocating memory heaps...',
                'Verifying cryptographic providers...',
                'Loading UI subsystems...',
                'Checking network latency...',
                'System ready.'
            ];
            
            let delay = 0;
            checks.forEach((check, i) => {
                delay += 600;
                setTimeout(() => {
                    setTerminalLines(prev => [...prev, `> ${check}`]);
                    if (i === checks.length - 1) {
                        setTimeout(() => setStep(2), 1000);
                    }
                }, delay);
            });
        }
    }, [step]);

    return (
        <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center font-mono text-white selection:bg-white selection:text-black">
            
            {/* Step 0: Intro */}
            {step === 0 && (
                <div className="text-center animate-fade-in space-y-8 max-w-2xl px-6">
                    <div className="flex justify-center mb-6">
                        <div className="bg-white text-black p-4 rounded-sm">
                            <Hexagon size={64} strokeWidth={1.5} />
                        </div>
                    </div>
                    <h1 className="text-6xl font-bold tracking-tighter mb-2">NEXUS<span className="text-neutral-600">DB</span></h1>
                    <p className="text-xl text-neutral-400 font-light">
                        Next-generation browser-resident database platform.
                    </p>
                    <div className="h-px w-24 bg-neutral-800 mx-auto my-8"></div>
                    <button 
                        onClick={() => setStep(1)}
                        className="group bg-white text-black px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-neutral-200 transition-all flex items-center gap-2 mx-auto"
                    >
                        Initialize System
                        <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            )}

            {/* Step 1: System Checks */}
            {step === 1 && (
                <div className="w-full max-w-lg p-6 border border-neutral-800 bg-neutral-950 shadow-2xl">
                    <div className="flex items-center gap-2 mb-4 border-b border-neutral-900 pb-2">
                        <Terminal size={14} />
                        <span className="text-xs font-bold uppercase">BOOT_SEQUENCE</span>
                    </div>
                    <div className="font-mono text-xs space-y-2 h-64 overflow-hidden flex flex-col justify-end">
                        {terminalLines.map((line, i) => (
                            <div key={i} className="text-neutral-300">
                                <span className="text-green-500 mr-2">✓</span>
                                {line.substring(2)}
                            </div>
                        ))}
                        <div className="animate-pulse text-white">_</div>
                    </div>
                </div>
            )}

            {/* Step 2: Configuration */}
            {step === 2 && (
                <div className="animate-fade-in w-full max-w-md space-y-8">
                     <div className="text-center">
                        <h2 className="text-2xl font-bold mb-2">WORKSPACE SETUP</h2>
                        <p className="text-neutral-500 text-sm">Define your local instance identity.</p>
                     </div>

                     <div className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold mb-2 uppercase text-neutral-400">Workspace Name</label>
                            <input 
                                autoFocus
                                value={workspaceName}
                                onChange={(e) => setWorkspaceName(e.target.value)}
                                className="w-full bg-neutral-900 border border-neutral-800 p-4 text-white focus:outline-none focus:border-white transition-colors"
                                placeholder="e.g. Primary_Cluster"
                            />
                        </div>
                        
                        <div className="bg-neutral-900 p-4 border border-neutral-800 text-xs text-neutral-400 flex items-start gap-3">
                             <div className="mt-0.5"><Check size={14} className="text-white" /></div>
                             <p>By proceeding, you acknowledge that this instance runs locally within your browser's execution environment using IndexedDB.</p>
                        </div>

                        <button 
                            onClick={() => {
                                if (workspaceName) setStep(3);
                            }}
                            disabled={!workspaceName}
                            className="w-full bg-white text-black py-4 font-bold uppercase tracking-widest hover:bg-neutral-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                            Create Instance
                        </button>
                     </div>
                </div>
            )}

            {/* Step 3: Complete */}
            {step === 3 && (
                <div className="text-center animate-fade-in">
                    <div className="mb-8 relative inline-block">
                         <div className="absolute inset-0 bg-white blur-xl opacity-20 animate-pulse"></div>
                         <div className="w-16 h-16 bg-white flex items-center justify-center relative z-10">
                            <Check size={32} className="text-black" strokeWidth={3} />
                         </div>
                    </div>
                    <h2 className="text-3xl font-bold mb-4">SYSTEM ONLINE</h2>
                    <p className="text-neutral-500 mb-8 max-w-sm mx-auto">
                        Instance <span className="text-white font-bold">{workspaceName}</span> has been successfully mounted and is ready for operations.
                    </p>
                    <button 
                        onClick={onComplete}
                        className="border border-white text-white px-8 py-3 text-xs font-bold uppercase hover:bg-white hover:text-black transition-all"
                    >
                        Launch Console
                    </button>
                </div>
            )}

            <div className="fixed bottom-8 text-[10px] text-neutral-700 font-mono">
                NEXUS_ENGINE v1.0.4 // INITIALIZER
            </div>
        </div>
    );
};

export default Onboarding;
