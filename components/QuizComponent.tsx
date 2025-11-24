import React, { useState } from 'react';
import { CheckCircle2, XCircle, HelpCircle } from 'lucide-react';
import { QuizData } from '../types';

interface QuizProps {
  data: QuizData;
}

const QuizComponent: React.FC<QuizProps> = ({ data }) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = () => {
    if (selected) setIsSubmitted(true);
  };

  const currentOption = data.options.find(o => o.id === selected);
  const isCorrect = currentOption?.isCorrect;

  return (
    <div className="my-8 bg-slate-50 border border-slate-200 rounded-xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <HelpCircle className="text-blue-600" size={20} />
        <h4 className="font-bold text-slate-800">Knowledge Check</h4>
      </div>
      
      <p className="text-lg font-medium text-slate-700 mb-6">{data.question}</p>
      
      <div className="space-y-3">
        {data.options.map((option) => (
          <button
            key={option.id}
            onClick={() => !isSubmitted && setSelected(option.id)}
            className={`w-full p-4 rounded-lg border text-left transition-all ${
              isSubmitted
                ? option.isCorrect
                  ? 'bg-green-100 border-green-500 text-green-800'
                  : selected === option.id
                    ? 'bg-red-100 border-red-500 text-red-800'
                    : 'bg-white border-slate-200 text-slate-400'
                : selected === option.id
                  ? 'bg-blue-50 border-blue-500 shadow-sm'
                  : 'bg-white border-slate-200 hover:border-blue-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <span>{option.text}</span>
              {isSubmitted && option.isCorrect && <CheckCircle2 size={20} className="text-green-600" />}
              {isSubmitted && selected === option.id && !option.isCorrect && <XCircle size={20} className="text-red-600" />}
            </div>
          </button>
        ))}
      </div>

      {!isSubmitted ? (
        <button
          onClick={handleSubmit}
          disabled={!selected}
          className="mt-6 bg-slate-900 text-white px-6 py-2 rounded-lg hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Check Answer
        </button>
      ) : (
        <div className={`mt-6 p-4 rounded-lg ${isCorrect ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
          <p className="font-bold mb-1">{isCorrect ? 'Correct!' : 'Incorrect'}</p>
          <p className="text-sm opacity-90">{data.explanation}</p>
        </div>
      )}
    </div>
  );
};

export default QuizComponent;