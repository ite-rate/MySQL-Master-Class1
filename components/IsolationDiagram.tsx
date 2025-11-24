import React, { useState } from 'react';
import { Layers, RefreshCw } from 'lucide-react';

const IsolationDiagram: React.FC = () => {
  const [level, setLevel] = useState<'rc' | 'rr'>('rr');

  return (
    <div className="my-8 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-lg transition-all ring-1 ring-slate-100">
      <div className="bg-slate-50 p-4 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
         <div className="flex items-center gap-2">
            <Layers className="text-blue-600" size={20} />
            <h3 className="font-bold text-slate-700">Isolation Level Simulator</h3>
         </div>
         <div className="flex bg-slate-200 rounded-lg p-1 text-xs">
            <button 
                onClick={() => setLevel('rc')} 
                className={`px-4 py-1.5 rounded-md transition-all font-medium ${level === 'rc' ? 'bg-white text-blue-600 shadow-sm ring-1 ring-black/5' : 'text-slate-500 hover:text-slate-700'}`}
            >
                Read Committed (RC)
            </button>
            <button 
                onClick={() => setLevel('rr')} 
                className={`px-4 py-1.5 rounded-md transition-all font-medium ${level === 'rr' ? 'bg-white text-blue-600 shadow-sm ring-1 ring-black/5' : 'text-slate-500 hover:text-slate-700'}`}
            >
                Repeatable Read (RR)
            </button>
         </div>
      </div>

      <div className="p-8 relative min-h-[400px]">
         {/* Time Line Center */}
         <div className="absolute left-1/2 top-8 bottom-8 w-0.5 bg-slate-100 -translate-x-1/2 flex flex-col justify-between py-4">
             <div className="w-2 h-2 bg-slate-300 rounded-full -ml-[3px]"></div>
             <div className="text-[10px] text-slate-300 font-mono rotate-90 tracking-widest origin-center translate-y-4">TIME</div>
             <div className="w-2 h-2 bg-slate-300 rounded-full -ml-[3px]"></div>
         </div>
         
         <div className="grid grid-cols-2 gap-8 md:gap-16">
            {/* Transaction A */}
            <div className="flex flex-col relative">
                <div className="self-center bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-bold mb-8 border border-blue-200 z-10">Transaction A (Reader)</div>
                
                <div className="space-y-12">
                    {/* Step 1: Begin */}
                    <div className="flex items-center justify-end gap-4 relative">
                        <div className="px-3 py-1 bg-slate-50 border border-slate-200 rounded text-xs text-slate-500 font-mono">BEGIN;</div>
                        <div className="w-2 h-2 bg-slate-300 rounded-full absolute -right-[36px] md:-right-[52px]"></div>
                    </div>

                    {/* Step 2: First Select */}
                    <div className="flex items-center justify-end gap-4 relative">
                        <div className="p-3 bg-white border-2 border-blue-500 rounded-lg shadow-sm text-sm text-left w-full max-w-[220px] relative group">
                            <span className="text-blue-600 font-mono text-xs">SELECT balance ...</span>
                            <div className="mt-1 font-bold text-slate-800 flex justify-between items-center">
                                <span>Result: 1000</span>
                                {level === 'rr' && <span className="text-[10px] bg-blue-100 text-blue-700 px-1 rounded">ReadView Created</span>}
                            </div>
                        </div>
                        <div className="w-2 h-2 bg-blue-500 rounded-full absolute -right-[36px] md:-right-[52px] ring-4 ring-blue-100"></div>
                    </div>
                    
                    {/* Spacer for TxB update */}
                    <div className="h-20"></div> 

                    {/* Step 4: Second Select */}
                    <div className="flex items-center justify-end gap-4 relative">
                        <div className={`p-3 bg-white border-2 ${level === 'rr' ? 'border-green-500' : 'border-orange-500'} rounded-lg shadow-sm text-sm text-left w-full max-w-[220px] transition-colors duration-500`}>
                            <span className="text-blue-600 font-mono text-xs">SELECT balance ...</span>
                            <div className={`mt-1 font-bold ${level === 'rr' ? 'text-green-700' : 'text-orange-700'} transition-colors duration-500 flex items-center justify-between`}>
                                <span>Result: {level === 'rr' ? '1000' : '2000'}</span>
                                {level === 'rc' && <RefreshCw size={12} className="text-orange-500" />}
                            </div>
                            <div className="text-[10px] text-slate-400 mt-1 pt-1 border-t border-slate-100">
                                {level === 'rr' ? 'Uses Old ReadView' : 'Creates NEW ReadView'}
                            </div>
                        </div>
                         <div className={`w-2 h-2 rounded-full absolute -right-[36px] md:-right-[52px] ring-4 ${level === 'rr' ? 'bg-green-500 ring-green-100' : 'bg-orange-500 ring-orange-100'}`}></div>
                    </div>
                </div>
            </div>

            {/* Transaction B */}
            <div className="flex flex-col mt-20 relative">
                 <div className="self-center bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-bold mb-8 border border-purple-200 z-10">Transaction B (Writer)</div>
                 <div className="space-y-12">
                    
                    {/* Step 3: Update */}
                    <div className="flex items-center justify-start gap-4 relative">
                         <div className="w-2 h-2 bg-purple-500 rounded-full absolute -left-[36px] md:-left-[52px] ring-4 ring-purple-100"></div>
                        <div className="p-3 bg-white border-2 border-purple-500 rounded-lg shadow-sm text-sm text-left w-full max-w-[220px]">
                            <div className="text-purple-600 font-mono text-xs mb-1">UPDATE ... SET bal=2000;</div>
                            <div className="bg-green-100 text-green-800 text-[10px] font-bold px-2 py-1 inline-block rounded">COMMIT;</div>
                        </div>
                    </div>

                 </div>
            </div>
         </div>
      </div>
      
      <div className={`p-5 text-sm border-t border-slate-200 transition-colors duration-300 ${level === 'rr' ? 'bg-green-50/50' : 'bg-orange-50/50'}`}>
         {level === 'rr' ? (
             <div className="flex gap-3">
                 <div className="mt-1"><div className="w-4 h-4 rounded-full bg-green-500 text-white flex items-center justify-center text-[10px]">✓</div></div>
                 <div>
                    <h4 className="font-bold text-green-800">Repeatable Read (可重复读)</h4>
                    <p className="text-slate-600 mt-1">
                        在 RR 级别下，事务 A 只在<strong>第一次查询</strong>时生成 ReadView。之后的查询都复用这个视图，所以即使 B 提交了修改，A 看到的依然是它开始时的 1000。这保证了事务内的逻辑一致性。
                    </p>
                 </div>
             </div>
         ) : (
             <div className="flex gap-3">
                 <div className="mt-1"><div className="w-4 h-4 rounded-full bg-orange-500 text-white flex items-center justify-center text-[10px]">!</div></div>
                 <div>
                    <h4 className="font-bold text-orange-800">Read Committed (读已提交)</h4>
                    <p className="text-slate-600 mt-1">
                        在 RC 级别下，事务 A 的<strong>每次查询</strong>都会生成新的 ReadView。一旦 B 提交，A 下一次查询就能看到 2000。这就是"不可重复读"现象。
                    </p>
                 </div>
             </div>
         )}
      </div>
    </div>
  );
};

export default IsolationDiagram;