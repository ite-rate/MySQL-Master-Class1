import React from 'react';

const BPlusTreeDiagram: React.FC = () => {
  return (
    <div className="my-10 p-8 bg-slate-50 rounded-xl border border-slate-200 shadow-inner overflow-x-auto">
      <h3 className="text-center font-bold text-slate-800 mb-2">InnoDB B+ Tree 结构图</h3>
      <p className="text-center text-xs text-slate-500 mb-8">高度通常为 1-3 层 | 只有叶子节点存储完整数据</p>
      
      <div className="min-w-[600px] flex flex-col items-center gap-8">
        
        {/* Root Node */}
        <div className="flex flex-col items-center relative z-10">
            <div className="bg-blue-600 text-white px-4 py-3 rounded-lg shadow-lg border-b-4 border-blue-800 text-xs font-mono relative group cursor-help">
                <div className="font-bold mb-1 text-blue-200">Root Page (Page 1)</div>
                <div className="flex gap-1">
                   <div className="bg-blue-500 p-1.5 rounded flex items-center border border-blue-400 hover:bg-blue-400 transition-colors">
                       <span className="mr-2 border-r border-blue-300 pr-2">id &lt; 20</span>
                       <span className="text-[10px] text-blue-200">ptr->P2</span>
                   </div>
                   <div className="bg-blue-500 p-1.5 rounded flex items-center border border-blue-400 hover:bg-blue-400 transition-colors">
                       <span className="mr-2 border-r border-blue-300 pr-2">id &ge; 20</span>
                       <span className="text-[10px] text-blue-200">ptr->P3</span>
                   </div>
                </div>
                {/* Tooltip */}
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                    非叶子节点：只存主键值和页号指针
                </div>
            </div>
            
            {/* Lines */}
            <div className="h-6 w-px bg-slate-300"></div>
            <div className="w-48 h-px bg-slate-300 relative">
                <div className="absolute left-0 top-0 h-4 w-px bg-slate-300"></div>
                <div className="absolute right-0 top-0 h-4 w-px bg-slate-300"></div>
            </div>
        </div>

        {/* Internal Nodes Layer (Mocked as simple for visual clarity, usually these are recursive) */}
        
        {/* Leaf Nodes */}
        <div className="flex gap-6 items-start mt-2">
            {/* Page 2 Group */}
             <div className="flex flex-col items-center">
                 <div className="bg-indigo-50 text-indigo-900 border border-indigo-200 px-3 py-1 rounded text-[10px] font-bold mb-2">Internal P2</div>
                 <div className="flex gap-2">
                     <div className="bg-emerald-50 border-2 border-emerald-400 text-emerald-900 p-2 rounded-md text-[10px] w-28 shadow-sm relative hover:-translate-y-1 transition-transform">
                        <div className="font-bold border-b border-emerald-200 mb-1 text-emerald-700">Leaf Page 4</div>
                        <div className="space-y-1 font-mono">
                            <div className="flex justify-between bg-white/50 px-1"><span>id:1</span> <span>{'{...}'}</span></div>
                            <div className="flex justify-between bg-white/50 px-1"><span>id:5</span> <span>{'{...}'}</span></div>
                        </div>
                        <div className="absolute -right-3 top-1/2 -translate-y-1/2 text-slate-400 z-0">→</div>
                    </div>
                    <div className="bg-emerald-50 border-2 border-emerald-400 text-emerald-900 p-2 rounded-md text-[10px] w-28 shadow-sm relative hover:-translate-y-1 transition-transform">
                        <div className="font-bold border-b border-emerald-200 mb-1 text-emerald-700">Leaf Page 5</div>
                        <div className="space-y-1 font-mono">
                            <div className="flex justify-between bg-white/50 px-1"><span>id:10</span> <span>{'{...}'}</span></div>
                            <div className="flex justify-between bg-white/50 px-1"><span>id:15</span> <span>{'{...}'}</span></div>
                        </div>
                        <div className="absolute -right-3 top-1/2 -translate-y-1/2 text-slate-400 z-0">→</div>
                    </div>
                 </div>
             </div>

             {/* Page 3 Group */}
             <div className="flex flex-col items-center">
                 <div className="bg-indigo-50 text-indigo-900 border border-indigo-200 px-3 py-1 rounded text-[10px] font-bold mb-2">Internal P3</div>
                 <div className="flex gap-2">
                    <div className="bg-emerald-50 border-2 border-emerald-400 text-emerald-900 p-2 rounded-md text-[10px] w-28 shadow-sm relative hover:-translate-y-1 transition-transform">
                         <div className="font-bold border-b border-emerald-200 mb-1 text-emerald-700">Leaf Page 6</div>
                         <div className="space-y-1 font-mono">
                             <div className="flex justify-between bg-white/50 px-1"><span>id:20</span> <span>{'{...}'}</span></div>
                             <div className="flex justify-between bg-white/50 px-1"><span>id:25</span> <span>{'{...}'}</span></div>
                         </div>
                         <div className="absolute -right-3 top-1/2 -translate-y-1/2 text-slate-400 z-0">→</div>
                    </div>
                     <div className="bg-emerald-50 border-2 border-emerald-400 text-emerald-900 p-2 rounded-md text-[10px] w-28 shadow-sm hover:-translate-y-1 transition-transform">
                         <div className="font-bold border-b border-emerald-200 mb-1 text-emerald-700">Leaf Page 7</div>
                         <div className="space-y-1 font-mono">
                             <div className="flex justify-between bg-white/50 px-1"><span>id:50</span> <span>{'{...}'}</span></div>
                         </div>
                    </div>
                 </div>
             </div>
        </div>

        <div className="mt-6 flex gap-4 text-xs">
            <div className="flex items-center gap-2 bg-blue-50 px-3 py-1 rounded text-blue-700 border border-blue-200">
                <div className="w-3 h-3 bg-blue-500 rounded"></div>
                <span>索引段 (Index Segment)</span>
            </div>
            <div className="flex items-center gap-2 bg-emerald-50 px-3 py-1 rounded text-emerald-700 border border-emerald-200">
                <div className="w-3 h-3 bg-emerald-400 rounded border border-emerald-600"></div>
                <span>数据段 (Data Segment)</span>
            </div>
        </div>
        
        <div className="bg-yellow-50 p-3 rounded border border-yellow-200 text-xs text-slate-600 max-w-lg text-center leading-relaxed">
            💡 <strong>Range Scan 优势:</strong> 当查询 <code>WHERE id &gt; 10</code> 时，B+ 树只需定位到 Page 5 中的 10，然后沿着底部的 <strong>双向链表</strong> 向右遍历即可，无需重新回到根节点查找，这就是 B+ 树之所以快的原因。
        </div>
      </div>
    </div>
  );
};

export default BPlusTreeDiagram;