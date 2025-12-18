
import React, { useState, useEffect, useCallback } from 'react';
import { WallpaperStyle, GenerationState } from './types';
import { STYLE_PRESETS, LOADING_MESSAGES } from './constants';
import { generateWallpaper } from './services/geminiService';
import StyleCard from './components/StyleCard';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [selectedStyle, setSelectedStyle] = useState<WallpaperStyle>(WallpaperStyle.DREAMY);
  const [state, setState] = useState<GenerationState>({
    isGenerating: false,
    resultUrl: null,
    error: null,
    progress: '',
  });

  const [loadingMsgIndex, setLoadingMsgIndex] = useState(0);

  // Rotate loading messages
  useEffect(() => {
    let interval: any;
    if (state.isGenerating) {
      interval = setInterval(() => {
        setLoadingMsgIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [state.isGenerating]);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setState(prev => ({ ...prev, error: '설명 문구를 입력해주세요.' }));
      return;
    }

    setState({
      isGenerating: true,
      resultUrl: null,
      error: null,
      progress: LOADING_MESSAGES[0],
    });

    try {
      const url = await generateWallpaper(prompt, selectedStyle);
      setState({
        isGenerating: false,
        resultUrl: url,
        error: null,
        progress: '',
      });
    } catch (err: any) {
      setState({
        isGenerating: false,
        resultUrl: null,
        error: err.message || '이미지 생성에 실패했습니다.',
        progress: '',
      });
    }
  };

  const downloadImage = () => {
    if (!state.resultUrl) return;
    const link = document.createElement('a');
    link.href = state.resultUrl;
    link.download = `wallpaper-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100 max-w-md mx-auto relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-gradient-to-b from-blue-900/20 to-transparent pointer-events-none" />

      {/* Header */}
      <header className="px-6 py-8 relative z-10">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
          감성 배경화면 AI
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          당신만의 특별한 모바일 배경화면을 만드세요
        </p>
      </header>

      {/* Main Form */}
      <main className="flex-1 px-6 pb-24 relative z-10 flex flex-col gap-8">
        {/* Prompt Input */}
        <section className="flex flex-col gap-3">
          <label className="text-sm font-semibold text-slate-300 ml-1">설명 입력 (한글 가능)</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="어떤 배경화면을 원하시나요? (예: 새벽녘 보라색 하늘의 바다, 사이버펑크 고양이 등)"
            className="w-full h-32 bg-slate-900/50 border border-slate-700 rounded-2xl p-4 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
          />
        </section>

        {/* Style Selection */}
        <section className="flex flex-col gap-3">
          <label className="text-sm font-semibold text-slate-300 ml-1">스타일 선택</label>
          <div className="flex gap-3 overflow-x-auto pb-4 custom-scroll">
            {STYLE_PRESETS.map((style) => (
              <StyleCard
                key={style.id}
                id={style.id}
                label={style.label}
                icon={style.icon}
                isSelected={selectedStyle === style.id}
                onSelect={setSelectedStyle}
              />
            ))}
          </div>
        </section>

        {/* Error State */}
        {state.error && (
          <div className="p-4 bg-red-900/30 border border-red-800 text-red-400 rounded-xl text-sm fade-in">
            <i className="fas fa-exclamation-circle mr-2"></i>
            {state.error}
          </div>
        )}

        {/* Result Area */}
        {state.isGenerating ? (
          <div className="flex flex-col items-center justify-center gap-6 mt-4 fade-in">
            <div className="aspect-[9/16] w-full max-w-[280px] rounded-3xl loading-shimmer relative overflow-hidden shadow-2xl shadow-blue-900/20">
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                 <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                 <p className="text-blue-400 font-medium animate-pulse">
                   {LOADING_MESSAGES[loadingMsgIndex]}
                 </p>
              </div>
            </div>
          </div>
        ) : state.resultUrl ? (
          <div className="flex flex-col items-center gap-6 mt-4 fade-in">
            <div className="relative group aspect-[9/16] w-full max-w-[280px] rounded-3xl overflow-hidden shadow-2xl shadow-black/50 border-4 border-slate-800">
              <img 
                src={state.resultUrl} 
                alt="Generated Wallpaper" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-8 pointer-events-none">
                <p className="text-white text-xs font-medium">9:16 비율 배경화면</p>
              </div>
            </div>
            
            <div className="flex gap-4 w-full">
              <button
                onClick={downloadImage}
                className="flex-1 py-4 bg-white text-slate-900 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-200 transition-colors shadow-lg shadow-white/5 active:scale-95"
              >
                <i className="fas fa-download"></i>
                이미지 저장하기
              </button>
              <button
                onClick={() => setState(prev => ({ ...prev, resultUrl: null }))}
                className="w-16 h-full py-4 bg-slate-800 text-slate-100 rounded-2xl flex items-center justify-center hover:bg-slate-700 transition-colors active:scale-95"
              >
                <i className="fas fa-redo-alt"></i>
              </button>
            </div>
          </div>
        ) : null}
      </main>

      {/* Sticky Bottom Action */}
      {!state.isGenerating && !state.resultUrl && (
        <div className="fixed bottom-0 left-0 right-0 p-6 bg-slate-950/80 backdrop-blur-xl border-t border-slate-800 max-w-md mx-auto z-20">
          <button
            onClick={handleGenerate}
            disabled={state.isGenerating}
            className="w-full py-5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-blue-900/30 active:scale-95 transition-transform disabled:opacity-50 disabled:scale-100"
          >
            배경화면 생성하기
          </button>
        </div>
      )}

      {/* Footer Info */}
      <footer className="text-center py-10 opacity-30 text-[10px] uppercase tracking-widest mt-auto mb-20">
        Powered by Google Gemini 2.5 Flash
      </footer>
    </div>
  );
};

export default App;
