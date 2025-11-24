import React from 'react';
import { ArrowDown } from 'lucide-react';

const MvccDiagram: React.FC = () => {
  return (
    <div className="my-8 p-6 bg-white rounded-xl border border-slate-200 shadow-sm">
      <h3 className="text-center font-bold text-slate-700 mb-2">Undo Log Version Chain</h3>
      <p className="text-center text-xs text-slate-500 mb-6">How MySQL finds historical versions of a record</p>
      
      <div className="flex flex-col items-center gap-2 max-w-md mx-auto">
        {/* Latest Version */}
        <div className="w-full border-2 border-green-500 bg-green-50 rounded-lg p-3 relative shadow-md">
           <div className="absolute -left-24 top-4 text-xs font-bold text-green-700">Current Record (Buffer Pool)</div>
           <div className="grid grid-cols-3 gap-2 text-center text-xs">
               <div className="border border-green-200 p-1 rounded bg-white">
                   <div className="text-[9px] text-slate-400">DB_TRX_ID</div>
                   <div className="font-mono font-bold text-slate-700">103</div>
               </div>
               <div className="border border-green-200 p-1 rounded bg-white col-span-2">
                   <div className="text-[9px] text-slate-400">DATA</div>
                   <div className="font-mono text-slate-700">id:1, age: <span className="text-red-600 font-bold">30</span></div>
               </div>
               <div className="border border-green-200 p-1 rounded bg-white col-span-3 flex items-center justify-between px-2">
                   <div className="text-[9px] text-slate-400">DB_ROLL_PTR</div>
                   <div className="font-mono text-blue-600">0xFA02</div>
               </div>
           </div>
        </div>

        <ArrowDown className="text-slate-400" size={20} />

        {/* Undo Log 1 */}
        <div className="w-full border-2 border-slate-300 border-dashed bg-slate-50 rounded-lg p-3 relative opacity-90">
           <div className="absolute -left-24 top-4 text-xs font-bold text-slate-500">Undo Log 1</div>
           <div className="grid grid-cols-3 gap-2 text-center text-xs">
               <div className="border border-slate-200 p-1 rounded bg-white">
                   <div className="text-[9px] text-slate-400">TRX_ID</div>
                   <div className="font-mono text-slate-700">102</div>
               </div>
               <div className="border border-slate-200 p-1 rounded bg-white col-span-2">
                   <div className="text-[9px] text-slate-400">OLD DATA</div>
                   <div className="font-mono text-slate-500">id:1, age: 25</div>
               </div>
               <div className="border border-slate-200 p-1 rounded bg-white col-span-3 flex items-center justify-between px-2">
                   <div className="text-[9px] text-slate-400">ROLL_PTR</div>
                   <div className="font-mono text-blue-600">0xFA01</div>
               </div>
           </div>
        </div>

        <ArrowDown className="text-slate-400" size={20} />

        {/* Undo Log 2 */}
        <div className="w-full border-2 border-slate-300 border-dashed bg-slate-50 rounded-lg p-3 relative opacity-70">
           <div className="absolute -left-24 top-4 text-xs font-bold text-slate-500">Undo Log 2</div>
           <div className="grid grid-cols-3 gap-2 text-center text-xs">
               <div className="border border-slate-200 p-1 rounded bg-white">
                   <div className="text-[9px] text-slate-400">TRX_ID</div>
                   <div className="font-mono text-slate-700">99</div>
               </div>
               <div className="border border-slate-200 p-1 rounded bg-white col-span-2">
                   <div className="text-[9px] text-slate-400">OLD DATA</div>
                   <div className="font-mono text-slate-500">id:1, age: 18</div>
               </div>
               <div className="border border-slate-200 p-1 rounded bg-white col-span-3 flex items-center justify-between px-2">
                   <div className="text-[9px] text-slate-400">ROLL_PTR</div>
                   <div className="font-mono text-blue-600">NULL</div>
               </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default MvccDiagram;