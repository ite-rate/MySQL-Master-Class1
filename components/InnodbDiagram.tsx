import React from 'react';

const InnodbDiagram: React.FC = () => {
  return (
    <div className="my-8 p-6 bg-white rounded-xl border border-slate-200 shadow-sm">
      <h3 className="text-center font-bold text-slate-700 mb-6">InnoDB Architecture</h3>
      <div className="flex flex-col md:flex-row gap-8">
        {/* Memory Structure */}
        <div className="flex-1 border-2 border-blue-200 rounded-lg p-4 bg-blue-50/50 relative">
          <div className="absolute -top-3 left-4 bg-blue-500 text-white text-xs px-2 py-1 rounded">In-Memory Structures</div>
          
          <div className="space-y-4 mt-2">
            <div className="bg-white border-2 border-blue-300 rounded h-32 p-2 flex flex-col items-center justify-center shadow-sm">
              <span className="font-bold text-blue-800">Buffer Pool</span>
              <div className="flex gap-1 mt-2">
                {[1,2,3,4,5].map(i => (
                   <div key={i} className={`w-6 h-6 rounded ${i===2 ? 'bg-red-200' : i===4 ? 'bg-green-200' : 'bg-slate-100'} border border-slate-300 text-[8px] flex items-center justify-center text-slate-500`}>Page</div>
                ))}
              </div>
              <div className="text-[10px] text-slate-500 mt-1">Caches Data & Indexes</div>
            </div>
            
            <div className="grid grid-cols-2 gap-2">
                <div className="bg-white border border-indigo-300 rounded p-2 text-center shadow-sm">
                    <div className="text-xs font-bold text-indigo-800">Change Buffer</div>
                </div>
                <div className="bg-white border border-orange-300 rounded p-2 text-center shadow-sm">
                    <div className="text-xs font-bold text-orange-800">Log Buffer</div>
                    <div className="text-[8px] text-slate-500">Redo Logs</div>
                </div>
            </div>
            <div className="bg-white border border-purple-300 rounded p-2 text-center shadow-sm">
                <div className="text-xs font-bold text-purple-800">Adaptive Hash Index</div>
            </div>
          </div>
        </div>

        {/* Thread Connectors */}
        <div className="hidden md:flex flex-col justify-center items-center w-12 gap-2">
             <div className="text-[10px] font-mono text-slate-400 text-center w-24 -ml-6 transform -rotate-90">Background Threads</div>
             <div className="h-1 w-full bg-slate-300 rounded-full"></div>
             <div className="h-1 w-full bg-slate-300 rounded-full"></div>
             <div className="h-1 w-full bg-slate-300 rounded-full"></div>
             <div className="text-[8px] text-center text-slate-500">Flush / Fetch</div>
        </div>

        {/* Disk Structure */}
        <div className="flex-1 border-2 border-slate-300 rounded-lg p-4 bg-slate-100 relative">
           <div className="absolute -top-3 left-4 bg-slate-600 text-white text-xs px-2 py-1 rounded">On-Disk Structures</div>
           
           <div className="grid grid-cols-1 gap-3 mt-2">
               <div className="bg-white border border-slate-400 rounded p-3 shadow-sm">
                   <div className="font-bold text-slate-700 text-sm">System Tablespace</div>
                   <div className="text-[10px] text-slate-500">ibdata1 (Doublewrite Buffer, Change Buffer)</div>
               </div>
               <div className="bg-white border border-slate-400 rounded p-3 shadow-sm">
                   <div className="font-bold text-slate-700 text-sm">File-Per-Table (.ibd)</div>
                   <div className="text-[10px] text-slate-500">Segments, Extents, Pages</div>
               </div>
               <div className="flex gap-2">
                    <div className="flex-1 bg-white border border-red-400 rounded p-2 shadow-sm">
                        <div className="font-bold text-red-800 text-xs">Redo Log Files</div>
                        <div className="text-[9px] text-slate-500">ib_logfile0, ib_logfile1</div>
                    </div>
                    <div className="flex-1 bg-white border border-green-400 rounded p-2 shadow-sm">
                        <div className="font-bold text-green-800 text-xs">Undo Tablespace</div>
                        <div className="text-[9px] text-slate-500">Rollback Segments</div>
                    </div>
               </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default InnodbDiagram;