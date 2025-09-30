import React, { useState } from 'react';

interface ApiKeyModalProps {
  onSave: (apiKey: string) => void;
  onClear: () => void;
  isDismissible?: boolean;
  onClose?: () => void;
}

const CloseIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
);


const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ onSave, onClear, isDismissible = false, onClose }) => {
  const [key, setKey] = useState('');

  const handleSave = () => {
    if (key.trim()) {
      onSave(key.trim());
    }
  };

  const handleClear = () => {
    setKey('');
    onClear();
  };


  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4" aria-modal="true" role="dialog">
      <div className="bg-slate-800 border border-slate-700 rounded-lg shadow-xl max-w-lg w-full p-6 space-y-4 transform transition-all animate-fade-in-up relative">
        {isDismissible && onClose && (
            <button 
                onClick={onClose}
                className="absolute top-4 right-4 text-slate-500 hover:text-slate-200 transition-colors"
                aria-label="Fechar modal"
            >
                <CloseIcon />
            </button>
        )}
        <h2 className="text-2xl font-bold text-center text-indigo-400">Configurar Chave de API</h2>
        <p className="text-slate-400 text-center">
          Para usar este aplicativo, você precisa de uma chave de API do Google AI Studio.
        </p>
        <div className="space-y-2">
            <label htmlFor="api-key-input" className="block text-sm font-medium text-slate-300">Sua Chave de API do Gemini:</label>
            <input
                id="api-key-input"
                type="password"
                value={key}
                onChange={(e) => setKey(e.target.value)}
                placeholder="Cole sua chave de API aqui"
                className="w-full bg-slate-900/70 border border-slate-600 rounded-md p-3 text-slate-200 focus:ring-2 focus:ring-indigo-500"
            />
        </div>
        <p className="text-xs text-slate-500 text-center">
            Você pode obter sua chave em{' '}
            <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:underline font-medium">
                Google AI Studio
            </a>. Sua chave é armazenada apenas no seu navegador.
        </p>
        <div className="flex flex-col sm:flex-row-reverse gap-3 pt-2">
            <button
                onClick={handleSave}
                disabled={!key.trim()}
                className="w-full flex items-center justify-center px-6 py-3 bg-indigo-600 text-white font-semibold rounded-md shadow-md hover:bg-indigo-700 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors"
            >
                Salvar e Começar
            </button>
            {isDismissible && (
                 <button
                    onClick={handleClear}
                    className="w-full sm:w-auto flex items-center justify-center px-6 py-3 bg-slate-600 text-slate-200 font-semibold rounded-md shadow-md hover:bg-slate-700 transition-colors"
                >
                    Trocar Chave
                </button>
            )}
        </div>
      </div>
    </div>
  );
};

export default ApiKeyModal;