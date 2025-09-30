import React from 'react';

const FeatherIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-8 w-8 sm:h-10 sm:w-10 text-indigo-400"
  >
    <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"></path>
    <line x1="16" y1="8" x2="2" y2="22"></line>
    <line x1="17.5" y1="15" x2="9" y2="15"></line>
  </svg>
);

const KeyIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/>
    </svg>
);

interface HeaderProps {
    onEditKey: () => void;
}

const Header: React.FC<HeaderProps> = ({ onEditKey }) => {
  return (
    <header className="text-center space-y-2 relative">
      <div className="flex items-center justify-center gap-3">
        <FeatherIcon />
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">
          Gerador de Histórias AI
        </h1>
      </div>
      <p className="text-slate-400 max-w-2xl mx-auto text-base sm:text-lg">
        Descreva sua ideia e deixe a IA tecer uma narrativa rica em detalhes, transformando sua imaginação em uma história inesquecível.
      </p>
      <div className="absolute top-0 right-0">
         <button
            onClick={onEditKey}
            title="Editar Chave de API"
            className="flex items-center gap-2 px-3 py-2 text-sm bg-slate-700/50 text-slate-300 rounded-lg hover:bg-slate-700 transition-colors"
        >
            <KeyIcon />
            <span>API Key</span>
        </button>
      </div>
    </header>
  );
};

export default Header;