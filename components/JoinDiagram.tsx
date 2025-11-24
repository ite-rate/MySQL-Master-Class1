import React from 'react';
import { ArrowRight, Search, Database } from 'lucide-react';

const JoinDiagram: React.FC = () => {
  return (
    <div className="my-8 p-6 bg-white border border-slate-200 rounded-xl shadow-lg">
      <h3 className="font-bold text-slate-800 text-center mb-1">Index Nested-Loop Join (NLJ)</h3>
      <p className="text-center text-xs text-slate-400 mb-8">Efficient Join Algorithm using Index Lookup</p>
      
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-0">
        
        {/* Driving Table */}
        <div className="relative group">
            <div className="absolute -top-6 left-0 right-0 text-center text-xs font-bold text-blue-600 uppercase tracking-wider">Driving Table (t1)</div>
            <div className="w-40 border-2 border-slate-300 rounded-lg bg-white overflow-hidden shadow-sm z-10 relative">
                <div className="bg-slate-100 px-3 py-2 text-xs font-bold border-b border-slate-200 flex items-center gap-2">
                    <Database size={12} />
                    User (Small)
                </div>
                <div className="p-0">
                    <div className="px-3 py-2 text-xs border-b border-slate-100 bg-blue-50 text-blue-700 font-mono flex justify-between items-center">
                        <span>id:10</span>
                        <ArrowRight size={12} />
                    </div>
                    <div className="px-3 py-2 text-xs border-b border-slate-100 text-slate-400 font-mono">id:12</div>
                    <div className="px-3 py-2 text-xs text-slate-400 font-mono">id:15</div>
                </div>
            </div>
            {/* Loop Indicator */}
            <div className="absolute -left-4 top-10 bottom-4 w-1 bg-slate-200 rounded-full"></div>
            <div className="absolute -left-6 top-1/2 -rotate-90 text-[10px] text-slate-400 font-bold">SCAN</div>
        </div>

        {/* Animation Arrow area */}
        <div className="w-32 h-20 flex flex-col items-center justify-center relative">
             <div className="w-full h-0.5 bg-blue-200 relative">
                 <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-blue-200 rotate-45 transform origin-center translate-x-1"></div>
                 <div className="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 bg-blue-100 text-blue-800 text-[10px] px-2 py-0.5 rounded border border-blue-200 whitespace-nowrap z-20">
                    user_id = 10
                 </div>
             </div>
        </div>

        {/* Driven Table */}
        <div className="relative">
            <div className="absolute -top-6 left-0 right-0 text-center text-xs font-bold text-green-600 uppercase tracking-wider">Driven Table (t2)</div>
            <div className="w-48 border-2 border-slate-300 rounded-lg bg-white overflow-hidden shadow-sm">
                <div className="bg-slate-100 px-3 py-2 text-xs font-bold border-b border-slate-200 flex items-center gap-2">
                    <Database size={12} />
                    Orders (Large)
                </div>
                <div className="p-4 bg-slate-50 relative">
                     {/* B+ Tree Abstract */}
                     <div className="border border-green-300 bg-green-50 rounded p-2 mb-2 text-center">
                        <div className="text-[10px] text-green-800 font-bold mb-1 flex items-center justify-center gap-1">
                            <Search size={10} /> idx_user_id (B+ Tree)
                        </div>
                        <div className="flex justify-center gap-1">
                             <div className="w-2 h-2 bg-green-200 rounded-full"></div>
                             <div className="w-2 h-2 bg-green-200 rounded-full"></div>
                             <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
                             <div className="w-2 h-2 bg-green-200 rounded-full"></div>
                        </div>
                     </div>
                     <div className="text-[10px] text-center text-slate-500">
                        Fast Lookup O(logN)
                     </div>
                </div>
            </div>
        </div>
      </div>

      <div className="mt-6 bg-amber-50 p-4 rounded-lg border border-amber-200 text-xs text-amber-900 shadow-sm flex gap-3">
        <div className="shrink-0 pt-0.5">⚠️</div>
        <div>
            <strong>优化法则 "小表驱动大表":</strong> 
            <ul className="list-disc ml-4 mt-1 space-y-1 text-amber-800/80">
                <li>总是让结果集较小的表作为 Driving Table。</li>
                <li><strong>必须</strong>给 Driven Table 的连接字段（ON user_id）加索引。</li>
                <li>如果 Driven Table 没索引，MySQL 会退化为 Block Nested Loop (BNL)，导致全表扫描，性能极其糟糕。</li>
            </ul>
        </div>
      </div>
    </div>
  );
};

export default JoinDiagram;