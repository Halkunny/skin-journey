'use client';

import { useState } from 'react';
import { quizQuestions, generatePersonalizedReading, type QuizAnswers } from '@/lib/quiz-data';
import { Button } from '@/components/ui/button';
import { ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';

interface QuizProps {
  onComplete: (answers: QuizAnswers) => void;
}

export function Quiz({ onComplete }: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [showReading, setShowReading] = useState(false);

  const handleAnswer = (answer: string) => {
    const newAnswers = {
      ...answers,
      [quizQuestions[currentQuestion].id]: answer
    };
    setAnswers(newAnswers);

    if (currentQuestion < quizQuestions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1);
      }, 300);
    } else {
      setTimeout(() => {
        setShowReading(true);
      }, 300);
    }
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  if (showReading) {
    const reading = generatePersonalizedReading(answers);
    
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-rose-50 via-white to-purple-50">
        <div className="max-w-2xl w-full">
          <div className="text-center mb-8 animate-in fade-in duration-700">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-rose-400 to-purple-400 mb-6">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Sua Jornada Começa Aqui
            </h2>
            <p className="text-gray-600 text-lg">
              Entendemos você. Veja o que descobrimos:
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 sm:p-12 shadow-2xl border border-gray-100 space-y-6 animate-in slide-in-from-bottom duration-700">
            {reading.map((message, index) => (
              <div
                key={index}
                className="flex items-start gap-4 animate-in fade-in slide-in-from-left duration-500"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="w-2 h-2 rounded-full bg-gradient-to-br from-rose-400 to-purple-400 mt-2 flex-shrink-0" />
                <p className="text-gray-700 text-lg leading-relaxed">
                  {message}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center animate-in fade-in duration-700" style={{ animationDelay: '600ms' }}>
            <Button
              onClick={() => onComplete(answers)}
              size="lg"
              className="bg-gradient-to-r from-rose-500 to-purple-500 hover:from-rose-600 hover:to-purple-600 text-white px-8 py-6 text-lg rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              Começar Minha Jornada
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const question = quizQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-rose-50 via-white to-purple-50">
      <div className="max-w-2xl w-full">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-medium text-gray-600">
              Pergunta {currentQuestion + 1} de {quizQuestions.length}
            </span>
            <span className="text-sm font-medium text-gray-600">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-rose-400 to-purple-400 transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 sm:p-12 shadow-2xl border border-gray-100 animate-in fade-in slide-in-from-bottom duration-500">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 leading-tight">
            {question.question}
          </h2>

          <div className="space-y-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option)}
                className="w-full text-left p-5 rounded-2xl border-2 border-gray-200 hover:border-rose-300 hover:bg-rose-50/50 transition-all duration-300 hover:scale-[1.02] hover:shadow-md group"
              >
                <span className="text-gray-700 group-hover:text-gray-900 font-medium">
                  {option}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Back Button */}
        {currentQuestion > 0 && (
          <div className="mt-6 text-center">
            <Button
              onClick={handleBack}
              variant="ghost"
              className="text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft className="mr-2 w-4 h-4" />
              Voltar
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
