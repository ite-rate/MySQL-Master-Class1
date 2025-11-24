import React from 'react';
import { Clock, CheckCircle } from 'lucide-react';
import { Lesson, LessonType } from '../types';
import SQLLab from './SQLLab';
import QuizComponent from './QuizComponent';
import InnodbDiagram from './InnodbDiagram';
import MvccDiagram from './MvccDiagram';
import BPlusTreeDiagram from './BPlusTreeDiagram';
import IsolationDiagram from './IsolationDiagram';
import JoinDiagram from './JoinDiagram';

interface LessonViewProps {
  lesson: Lesson;
  moduleTitle: string;
}

const LessonView: React.FC<LessonViewProps> = ({ lesson, moduleTitle }) => {
  const renderBlock = (block: any, index: number) => {
    switch (block.type) {
      case LessonType.TEXT:
        // Simple markdown-like parsing
        return (
          <div key={index} className="prose prose-slate max-w-none mb-8">
             {block.content?.split('\n').map((line: string, i: number) => {
               if (line.startsWith('## ')) return <h2 key={i} className="text-2xl font-bold text-slate-800 mt-8 mb-4 border-b border-slate-200 pb-2">{line.replace('## ', '')}</h2>;
               if (line.startsWith('### ')) return <h3 key={i} className="text-lg font-semibold text-slate-700 mt-6 mb-3 flex items-center gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full inline-block"></span>{line.replace('### ', '')}</h3>;
               if (line.startsWith('```sql')) return null; // Skip start code fence
               if (line.startsWith('```')) return null; // Skip end code fence
               if (line.startsWith('- **')) {
                  const parts = line.split('**:');
                  return <li key={i} className="ml-4 list-disc text-slate-600 my-1"><strong className="text-slate-800">{parts[0].replace('- **', '')}</strong>:{parts[1]}</li>;
               }
               if (line.startsWith('1. ')) return <div key={i} className="flex gap-2 mt-3 mb-1"><span className="font-bold text-blue-600 font-mono">{line.substring(0,2)}</span><span className="text-slate-700">{line.substring(3)}</span></div>;
               if (line.startsWith('> ')) return <div key={i} className="border-l-4 border-amber-400 bg-amber-50 p-4 rounded-r my-6 text-slate-700 italic flex gap-3"><span className="text-2xl text-amber-300">"</span>{line.replace('> ', '')}</div>;
               if (line.trim() === '') return <br key={i} />;
               return <p key={i} className="mb-3 leading-relaxed text-slate-600 text-base">{line}</p>;
             })}
          </div>
        );
      case LessonType.CODE:
        return (
          <div key={index} className="mb-8 shadow-lg rounded-lg overflow-hidden">
            <div className="bg-slate-800 text-slate-300 px-4 py-2 text-xs font-mono border-b border-slate-700 flex justify-between items-center">
              <span className="font-bold text-blue-400">{block.language?.toUpperCase() || 'SQL'}</span>
              <span className="opacity-50">Snippet</span>
            </div>
            <pre className="bg-slate-900 text-blue-100 p-5 overflow-x-auto font-mono text-sm leading-6">
              <code>{block.content}</code>
            </pre>
          </div>
        );
      case LessonType.QUIZ:
        return <QuizComponent key={index} data={block.quizData} />;
      case LessonType.DIAGRAM_INNODB:
        return <InnodbDiagram key={index} />;
      case LessonType.DIAGRAM_MVCC:
        return <MvccDiagram key={index} />;
      case LessonType.DIAGRAM_B_PLUS_TREE:
        return <BPlusTreeDiagram key={index} />;
      case LessonType.DIAGRAM_ISOLATION:
        return <IsolationDiagram key={index} />;
      case LessonType.DIAGRAM_JOIN:
        return <JoinDiagram key={index} />;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 md:px-12 py-12">
      <div className="mb-10 pb-8 border-b border-slate-200">
        <div className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold mb-4 uppercase tracking-wide">
            {moduleTitle.split(':')[0]}
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">{lesson.title}</h1>
        <div className="flex items-center gap-6 text-sm text-slate-500 font-medium">
          <div className="flex items-center gap-2">
            <Clock size={16} className="text-slate-400" />
            <span>{lesson.duration}</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle size={16} className="text-green-500" />
            <span>Interactive Guide</span>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        {lesson.blocks.map((block, i) => renderBlock(block, i))}
      </div>

      {lesson.labInitialSql && (
        <div className="mt-16 pt-10 border-t-2 border-slate-100">
          <div className="mb-6">
              <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
                <span className="w-8 h-8 bg-slate-800 text-white rounded flex items-center justify-center text-sm">>_</span>
                Hands-on Lab
              </h2>
              <p className="text-slate-500 mt-2">Use the simulator below to verify what you learned.</p>
          </div>
          <SQLLab initialCode={lesson.labInitialSql} />
        </div>
      )}
    </div>
  );
};

export default LessonView;