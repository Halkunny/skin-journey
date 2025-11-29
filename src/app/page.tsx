'use client';

import { useState, useEffect } from 'react';
import { Quiz } from '@/components/custom/quiz';
import { Button } from '@/components/ui/button';
import { Sparkles, Camera, TrendingUp, Calendar, Package } from 'lucide-react';
import type { QuizAnswers } from '@/lib/quiz-data';

export default function Home() {
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);

  useEffect(() => {
    // Verificar se o quiz já foi completado
    const completed = localStorage.getItem('skinjourney_quiz_completed');
    if (completed === 'true') {
      setQuizCompleted(true);
    }
  }, []);

  const handleQuizComplete = (answers: QuizAnswers) => {
    localStorage.setItem('skinjourney_quiz_completed', 'true');
    localStorage.setItem('skinjourney_quiz_answers', JSON.stringify(answers));
    setQuizCompleted(true);
  };

  const handleStartQuiz = () => {
    setShowQuiz(true);
  };

  if (showQuiz && !quizCompleted) {
    return <Quiz onComplete={handleQuizComplete} />;
  }

  if (quizCompleted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-purple-50">
        {/* Header */}
        <header className="border-b border-gray-200/50 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-400 to-purple-400 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
                  SkinJourney
                </h1>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="rounded-full border-gray-300"
              >
                Premium
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Welcome Section */}
          <div className="mb-12 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Bem-vinda à Sua Jornada
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Acompanhe a evolução da sua pele de forma visual, simples e personalizada
            </p>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            <button className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:scale-105 group">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-400 to-rose-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Camera className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Foto Diária</h3>
              <p className="text-sm text-gray-600">Registre hoje</p>
            </button>

            <button className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:scale-105 group">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-purple-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Evolução</h3>
              <p className="text-sm text-gray-600">Ver progresso</p>
            </button>

            <button className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:scale-105 group">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-400 to-pink-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Timeline</h3>
              <p className="text-sm text-gray-600">Sua jornada</p>
            </button>

            <button className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:scale-105 group">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Package className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Produtos</h3>
              <p className="text-sm text-gray-600">Minha rotina</p>
            </button>
          </div>

          {/* Stats Overview */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Visão Geral</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-rose-50 to-purple-50">
                <div className="text-3xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  0%
                </div>
                <div className="text-sm text-gray-600">Evolução Total</div>
              </div>
              <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-rose-50 to-purple-50">
                <div className="text-3xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  0
                </div>
                <div className="text-sm text-gray-600">Dias Registrados</div>
              </div>
              <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-rose-50 to-purple-50">
                <div className="text-3xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  0
                </div>
                <div className="text-sm text-gray-600">Produtos Testados</div>
              </div>
            </div>
          </div>

          {/* Empty State */}
          <div className="bg-white rounded-3xl p-12 shadow-xl border border-gray-100 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-rose-100 to-purple-100 flex items-center justify-center mx-auto mb-6">
                <Camera className="w-10 h-10 text-rose-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Comece Sua Jornada
              </h3>
              <p className="text-gray-600 mb-8">
                Tire sua primeira foto e comece a acompanhar a evolução da sua pele de forma visual e personalizada
              </p>
              <Button
                size="lg"
                className="bg-gradient-to-r from-rose-500 to-purple-500 hover:from-rose-600 hover:to-purple-600 text-white px-8 py-6 text-lg rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <Camera className="mr-2 w-5 h-5" />
                Tirar Primeira Foto
              </Button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // Landing Page
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-purple-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-rose-400 to-purple-400 mb-8 animate-pulse">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Sua Jornada de
            <span className="block bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
              Skincare Visual
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Acompanhe, visualize e entenda a evolução da sua pele ao longo do tempo de forma simples, estética e profundamente personalizada
          </p>
          <Button
            onClick={handleStartQuiz}
            size="lg"
            className="bg-gradient-to-r from-rose-500 to-purple-500 hover:from-rose-600 hover:to-purple-600 text-white px-10 py-7 text-xl rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105"
          >
            Começar Agora
            <Sparkles className="ml-2 w-6 h-6" />
          </Button>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-400 to-rose-500 flex items-center justify-center mb-6">
              <Camera className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Diário Visual
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Registre sua pele diariamente e crie uma linha do tempo visual da sua evolução
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-400 to-purple-500 flex items-center justify-center mb-6">
              <TrendingUp className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Evolução %
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Veja seu progresso em números claros e acompanhe cada melhora
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-400 to-pink-500 flex items-center justify-center mb-6">
              <Calendar className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Comparações
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Compare qualquer período e gere conteúdo antes/depois para redes sociais
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-rose-500 to-purple-500 rounded-3xl p-12 text-center shadow-2xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Pronta para ver resultados reais?
          </h2>
          <p className="text-rose-100 text-lg mb-8 max-w-2xl mx-auto">
            Comece respondendo 10 perguntas rápidas e receba uma análise personalizada da sua jornada
          </p>
          <Button
            onClick={handleStartQuiz}
            size="lg"
            className="bg-white text-rose-600 hover:bg-gray-50 px-10 py-7 text-xl rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 font-semibold"
          >
            Iniciar Quiz Personalizado
            <Sparkles className="ml-2 w-6 h-6" />
          </Button>
        </div>
      </div>
    </div>
  );
}
