import React from 'react';
import { Database, FileText, Lock, Server, Activity, ChevronRight, PlayCircle, Layers, Zap, Network } from 'lucide-react';
import { Module, Lesson } from '../types';

interface SidebarProps {
  modules: Module[];
  activeLessonId: string;
  onSelectLesson: (lessonId: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ modules, activeLessonId, onSelectLesson }) => {
  const getIcon = (moduleId: string) => {
    switch (moduleId) {
      case 'stored-procedures': return <FileText size={18} />;
      case 'locks': return <Lock size={18} />;
      case 'innodb-arch': return <Server size={18} />;
      case 'mvcc-isolation': return <Activity size={18} />;
      case 'index-deep-dive': return <Layers size={18} />;
      case 'optimizer-join': return <Zap size={18} />;
      default: return <Database size={18} />;
    }
  };

  return (
    <div className="w-72 bg-slate-900 text-slate-300 h-screen flex flex-col border-r border-slate-800 flex-shrink-0 shadow-2xl z-20">
      <div className="p-6 border-b border-slate-800 flex items-center gap-3 bg-slate-950">
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-2 rounded-lg shadow-lg shadow-blue-900/20">
          <Database size={24} className="text-white" />
        </div>
        <div>
          <h1 className="font-bold text-white text-lg leading-tight tracking-tight">MySQL</h1>
          <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Master Class</p>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto py-6">
        {modules.map((module) => (
          <div key={module.id} className="mb-8">
            <div className="px-6 mb-3 flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-widest group">
              <span className="group-hover:text-blue-400 transition-colors">{getIcon(module.id)}</span>
              <span className="group-hover:text-slate-300 transition-colors">{module.title.split(':')[0]}</span>
            </div>
            <div>
              {module.lessons.map((lesson) => (
                <button
                  key={lesson.id}
                  onClick={() => onSelectLesson(lesson.id)}
                  className={`w-full text-left px-6 py-2.5 flex items-center justify-between group transition-all duration-200 border-l-2 ${
                    activeLessonId === lesson.id
                      ? 'bg-blue-900/20 text-blue-400 border-blue-500'
                      : 'border-transparent hover:bg-slate-800/50 hover:text-slate-100 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 transition-colors ${activeLessonId === lesson.id ? 'bg-blue-400' : 'bg-slate-600 group-hover:bg-slate-400'}`}></div>
                    <span className="truncate text-sm font-medium opacity-90">{lesson.title.split(': ')[1] || lesson.title}</span>
                  </div>
                  {activeLessonId === lesson.id && <ChevronRight size={14} className="animate-in slide-in-from-left-2 fade-in duration-300" />}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      <div className="p-4 border-t border-slate-800 text-[10px] text-center text-slate-600 bg-slate-950">
        Interactive Course v2.1 • Built with React
      </div>
    </div>
  );
};

export default Sidebar;