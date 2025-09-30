import React from 'react';

interface PromptEnhancementModalProps {
  originalPrompt: string;
  enhancedPrompt: string;
  onConfirm: (prompt: string) => void;
  onClose: () => void;
  generationType: 'story' | 'prayer';
}

const CloseIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
);

const PromptEnhancementModal: React.FC<PromptEnhancementModalProps> = ({ 
  originalPrompt, 
  enhancedPrompt, 
  onConfirm, 
  onClose,
  generationType
}) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" aria-modal="true" role="dialog">
      <div className="bg-slate-800 border border-slate-700 rounded-lg shadow-xl max-w-4xl w-full p-6 space-y-6 transform transition-all animate-fade-in-up relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-500 hover:text-slate-200 transition-colors"
          aria-label="Fechar modal"
        >
          <CloseIcon />
        </button>

        <h2 className="text-2xl font-bold text-center text-indigo-400">Sugestão de Prompt Aprimorado</h2>
        <p className="text-slate-400 text-center">Nossa IA aprimorou sua ideia para gerar um resultado mais rico e detalhado. Escolha qual versão você prefere usar.</p>
        
        <div className="grid md:grid-cols-2 gap-4">
          {/* Original Prompt */}
          <div className="p-4 border border-slate-600 rounded-lg bg-slate-900/50 max-h-64 overflow-y-auto">
            <h3 className="font-semibold text-slate-300 mb-2">Sua Ideia Original:</h3>
            <p className="text-slate-400 text-sm break-words">{originalPrompt}</p>
          </div>
          
          {/* Enhanced Prompt */}
          <div className="p-4 border border-indigo-500 rounded-lg bg-indigo-900/20 ring-2 ring-indigo-500/50 max-h-64 overflow-y-auto">
            <h3 className="font-semibold text-indigo-300 mb-2">Sugestão Aprimorada:</h3>
            <p className="text-slate-300 text-sm break-words">{enhancedPrompt}</p>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
          <button
            onClick={() => onConfirm(enhancedPrompt)}
            className="w-full sm:w-auto flex items-center justify-center px-6 py-3 bg-indigo-600 text-white font-semibold rounded-md shadow-md hover:bg-indigo-700 transition-all duration-300 ease-in-out"
          >
            Usar Sugestão e {generationType === 'story' ? 'Criar História' : 'Criar Oração'}
          </button>
          <button
            onClick={() => onConfirm(originalPrompt)}
            className="w-full sm:w-auto text-center px-6 py-2 text-slate-300 font-medium rounded-md hover:bg-slate-700 transition-colors"
          >
            Usar minha ideia original
          </button>
        </div>
      </div>
    </div>
  );
};

export default PromptEnhancementModal;