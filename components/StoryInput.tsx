import React from 'react';
import Loader from './Loader';
import type { GenerationType } from '../App';

interface StoryInputProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  onGenerate: () => void;
  onEnhance: () => void;
  isLoading: boolean;
  isEnhancingPrompt: boolean;
  generationType: GenerationType;
  setGenerationType: (type: GenerationType) => void;
  characterLimit: number;
  setCharacterLimit: (limit: number) => void;
}

const TypeSelector: React.FC<Pick<StoryInputProps, 'generationType' | 'setGenerationType' | 'isLoading'>> = ({ generationType, setGenerationType, isLoading }) => (
  <div className="flex justify-center p-1 bg-slate-900/70 rounded-lg mb-4 border border-slate-700">
    <button
      onClick={() => setGenerationType('story')}
      disabled={isLoading}
      className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-300 w-1/2 ${
        generationType === 'story' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:bg-slate-800'
      }`}
    >
      História
    </button>
    <button
      onClick={() => setGenerationType('prayer')}
      disabled={isLoading}
      className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-300 w-1/2 ${
        generationType === 'prayer' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:bg-slate-800'
      }`}
    >
      Oração
    </button>
  </div>
);


const StoryInput: React.FC<StoryInputProps> = ({ 
  prompt, 
  setPrompt, 
  onGenerate, 
  onEnhance,
  isLoading,
  isEnhancingPrompt,
  generationType,
  setGenerationType,
  characterLimit,
  setCharacterLimit,
}) => {
  const totalIsLoading = isLoading || isEnhancingPrompt;

  const placeholders = {
    story: "Ex: Um cavaleiro perdido encontra uma cidade flutuante escondida nas nuvens...",
    prayer: "Ex: Uma oração por paz e clareza em momentos de dificuldade..."
  };

  const labels = {
    story: "Sua Ideia:",
    prayer: "Seu Pedido de Oração:"
  };

  const buttonTexts = {
    story: "Criar História",
    prayer: "Criar Oração"
  }
  
  const loadingTexts = {
    enhancing: 'Aprimorando...',
    generating: 'Gerando...',
  }

  return (
    <div className="bg-slate-800/50 p-6 rounded-lg shadow-lg border border-slate-700">
      <TypeSelector generationType={generationType} setGenerationType={setGenerationType} isLoading={totalIsLoading} />
      <label htmlFor="story-prompt" className="block text-lg font-medium text-slate-300 mb-2">
        {labels[generationType]}
      </label>
      <textarea
        id="story-prompt"
        rows={5}
        className="w-full bg-slate-900/70 border border-slate-600 rounded-md p-4 text-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors placeholder-slate-500"
        placeholder={placeholders[generationType]}
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        disabled={totalIsLoading}
      />
      <div className="mt-4">
        <label htmlFor="char-limit" className="block text-sm font-medium text-slate-400 mb-2">
          Limite de Caracteres: <span className="font-bold text-indigo-400">{characterLimit}</span>
        </label>
        <input
            id="char-limit"
            type="range"
            min="200"
            max="20000"
            step="100"
            value={characterLimit}
            onChange={(e) => setCharacterLimit(Number(e.target.value))}
            disabled={totalIsLoading}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500 disabled:opacity-50"
            aria-label="Definir limite de caracteres"
        />
      </div>
      <div className="mt-6 flex flex-col sm:flex-row justify-end items-center gap-3">
        <button
          onClick={onEnhance}
          disabled={totalIsLoading || !prompt}
          className="flex items-center justify-center w-full sm:w-auto px-6 py-3 bg-slate-700 text-slate-200 font-semibold rounded-md shadow-sm hover:bg-slate-600 disabled:bg-slate-600/50 disabled:cursor-not-allowed transition-all duration-300"
        >
          {isEnhancingPrompt ? (
            <>
              <Loader />
              <span className="ml-2">{loadingTexts.enhancing}</span>
            </>
          ) : (
            '✨ Aprimorar Ideia'
          )}
        </button>
        <button
          onClick={onGenerate}
          disabled={totalIsLoading || !prompt}
          className="flex items-center justify-center w-full sm:w-auto px-6 py-3 bg-indigo-600 text-white font-semibold rounded-md shadow-md hover:bg-indigo-700 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300 ease-in-out transform hover:scale-105 disabled:scale-100"
        >
          {isLoading && !isEnhancingPrompt ? (
            <>
              <Loader />
              <span className="ml-2">{loadingTexts.generating}</span>
            </>
          ) : (
            buttonTexts[generationType]
          )}
        </button>
      </div>
    </div>
  );
};

export default StoryInput;