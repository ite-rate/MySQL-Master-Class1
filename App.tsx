import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import LessonView from './components/LessonView';
import { courseData } from './data';
import { Lesson, Module } from './types';

const App: React.FC = () => {
  // Default to first lesson
  const [activeLessonId, setActiveLessonId] = useState<string>(courseData[0].lessons[0].id);

  // Helper to find current lesson and module
  const getCurrentContent = (): { lesson: Lesson; module: Module } => {
    for (const module of courseData) {
      const lesson = module.lessons.find(l => l.id === activeLessonId);
      if (lesson) {
        return { lesson, module };
      }
    }
    // Fallback
    return { lesson: courseData[0].lessons[0], module: courseData[0] };
  };

  const { lesson, module } = getCurrentContent();

  return (
    <div className="flex min-h-screen bg-white">
      <Sidebar 
        modules={courseData} 
        activeLessonId={activeLessonId} 
        onSelectLesson={setActiveLessonId} 
      />
      <main className="flex-1 h-screen overflow-y-auto scroll-smooth">
        <LessonView lesson={lesson} moduleTitle={module.title} />
      </main>
    </div>
  );
};

export default App;