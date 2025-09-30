import React, { useState, useEffect } from 'react';
import Loader from './Loader';

interface StoryOutputProps {
  story: string;
  isLoading: boolean;
  // CTA Props
  showCtaPrompt: boolean;
  isCtaLoading: boolean;
  ctaAdded: boolean;
  onAddCta: () => void;
  onDeclineCta: () => void;
  // Title Props
  showTitlePrompt: boolean;
  isTitleLoading: boolean;
  onGenerateTitles: () => void;
  onDeclineTitles: () => void;
  titleSuggestions: string[];
  // Description Props
  showDescriptionPrompt: boolean;
  isDescriptionInputVisible: boolean;
  isDescriptionLoading: boolean;
  onAcceptDescription: () => void;
  onDeclineDescription: () => void;
  onGenerateDescription: () => void;
  descriptionUserPrompt: string;
  setDescriptionUserPrompt: (prompt: string) => void;
  generatedDescription: string;
  // Tags Props
  showTagsPrompt: boolean;
  isTagsLoading: boolean;
  onGenerateTags: () => void;
  onDeclineTags: () => void;
  generatedTags: string;
  // Thumbnail Props
  showThumbnailPrompt: boolean;
  isThumbnailPromptInputVisible: boolean;
  isThumbnailLoading: boolean;
  onAcceptThumbnailPrompt: () => void;
  onDeclineThumbnailPrompt: () => void;
  onGenerateThumbnailPrompt: () => void;
  thumbnailUserPrompt: string;
  setThumbnailUserPrompt: (prompt: string) => void;
  generatedThumbnailPrompt: string;
  // Control Props
  onStartOver: () => void;
}

const LoadingSkeleton: React.FC = () => (
  <div className="space-y-4 animate-pulse">
    <div className="h-4 bg-slate-700 rounded w-3/4"></div>
    <div className="h-4 bg-slate-700 rounded"></div>
    <div className="h-4 bg-slate-700 rounded"></div>
    <div className="h-4 bg-slate-700 rounded w-5/6"></div>
    <div className="h-4 bg-slate-700 rounded w-1/2 mt-6"></div>
    <div className="h-4 bg-slate-700 rounded w-4/5"></div>
    <div className="h-4 bg-slate-700 rounded"></div>
  </div>
);

const CopyIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
);

const CheckIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
);

const DownloadIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
);

const RegenerateIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>
);

const StartOverIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 2v6h6M21.5 22v-6h-6"/><path d="M22 11.5A10 10 0 0 0 3.2 7.2M2 12.5a10 10 0 0 0 18.8 4.2"/></svg>
);


const StoryOutput: React.FC<StoryOutputProps> = ({ 
  story, 
  isLoading,
  showCtaPrompt,
  isCtaLoading,
  ctaAdded,
  onAddCta,
  onDeclineCta,
  showTitlePrompt,
  isTitleLoading,
  onGenerateTitles,
  onDeclineTitles,
  titleSuggestions,
  showDescriptionPrompt,
  isDescriptionInputVisible,
  isDescriptionLoading,
  onAcceptDescription,
  onDeclineDescription,
  onGenerateDescription,
  descriptionUserPrompt,
  setDescriptionUserPrompt,
  generatedDescription,
  showTagsPrompt,
  isTagsLoading,
  onGenerateTags,
  onDeclineTags,
  generatedTags,
  showThumbnailPrompt,
  isThumbnailPromptInputVisible,
  isThumbnailLoading,
  onAcceptThumbnailPrompt,
  onDeclineThumbnailPrompt,
  onGenerateThumbnailPrompt,
  thumbnailUserPrompt,
  setThumbnailUserPrompt,
  generatedThumbnailPrompt,
  onStartOver
}) => {
  const [editedStory, setEditedStory] = useState(story);
  const [isCopied, setIsCopied] = useState(false);
  const [copiedTitleIndex, setCopiedTitleIndex] = useState<number | null>(null);
  const [isDescriptionCopied, setIsDescriptionCopied] = useState(false);
  const [isTagsCopied, setIsTagsCopied] = useState(false);
  const [isThumbnailPromptCopied, setIsThumbnailPromptCopied] = useState(false);


  useEffect(() => {
    setEditedStory(story);
  }, [story]);

  const handleCopy = async (textToCopy: string, setCopiedState: (isCopied: boolean) => void) => {
    if (!textToCopy) return;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedState(true);
      setTimeout(() => setCopiedState(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };
  
  const handleCopyTitle = async (title: string, index: number) => {
    if (!title) return;
    await navigator.clipboard.writeText(title);
    setCopiedTitleIndex(index);
    setTimeout(() => setCopiedTitleIndex(null), 2000);
  }

  const handleSave = () => {
    if (!editedStory) return;
    const blob = new Blob([editedStory], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'texto-gerado.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };


  return (
    <div className="bg-slate-800/50 p-6 rounded-lg shadow-lg border border-slate-700 min-h-[200px] space-y-6">
      {/* Main Text Output */}
      <div>
        <div className="relative mb-4">
            <div className="flex justify-center items-center gap-2">
                <h2 className="text-xl font-semibold text-slate-300">Seu Texto Gerado:</h2>
                {ctaAdded && !isCtaLoading && (
                    <button 
                        onClick={onAddCta} 
                        title="Gerar CTA novamente"
                        className="p-1.5 rounded-full bg-slate-700/50 hover:bg-slate-600/70 text-slate-400 hover:text-slate-200 transition-all"
                        aria-label="Gerar CTA novamente"
                    >
                        <RegenerateIcon />
                    </button>
                )}
                {isCtaLoading && ctaAdded && <div className="w-5 h-5"><Loader /></div>}
            </div>
            
            {story && !isLoading && (
            <>
                <div className="absolute -top-2 left-0 z-10">
                    <span className="inline-flex items-center px-3 py-1 text-sm font-medium text-blue-300 bg-blue-900/50 rounded-full border border-blue-700">
                        {editedStory.length} Caracteres
                    </span>
                </div>
                <div className="absolute -top-2 right-0 flex items-center gap-2 z-10">
                <button
                    onClick={() => handleCopy(editedStory, setIsCopied)}
                    title={isCopied ? "Copiado!" : "Copiar para área de transferência"}
                    className="p-2 rounded-md bg-slate-700/50 hover:bg-slate-600/70 text-slate-400 hover:text-slate-200 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    aria-label="Copiar texto"
                    disabled={!editedStory}
                >
                    {isCopied ? <CheckIcon /> : <CopyIcon />}
                </button>
                <button
                    onClick={handleSave}
                    title="Salvar como arquivo .txt"
                    className="p-2 rounded-md bg-slate-700/50 hover:bg-slate-600/70 text-slate-400 hover:text-slate-200 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    aria-label="Salvar texto"
                    disabled={!editedStory}
                >
                    <DownloadIcon />
                </button>
                </div>
            </>
            )}
        </div>

        <div className="text-slate-300">
            {isLoading ? (
            <LoadingSkeleton />
            ) : story ? (
            <textarea
                value={editedStory}
                onChange={(e) => setEditedStory(e.target.value)}
                className="w-full bg-slate-900/70 border border-slate-600 rounded-md p-4 text-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors placeholder-slate-500 whitespace-pre-wrap min-h-[20rem]"
                aria-label="Texto gerado editável"
            />
            ) : (
            <p className="text-slate-500 italic text-center pt-4">Seu texto aparecerá aqui...</p>
            )}
        </div>
      </div>
      
       {/* CTA Prompt */}
       {showCtaPrompt && !isLoading && (
        <div className="p-4 bg-slate-900/50 border border-slate-700 rounded-lg text-center transition-all duration-300 ease-in-out">
            <p className="mb-3 text-slate-300">Deseja adicionar uma chamada para ação (CTA) no final?</p>
            <div className="flex justify-center gap-4">
                <button 
                    onClick={onAddCta} 
                    disabled={isCtaLoading}
                    className="flex items-center justify-center px-4 py-2 bg-green-600 text-white font-semibold rounded-md shadow-md hover:bg-green-700 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all"
                >
                    {isCtaLoading ? <><Loader /> Gerando...</> : 'Sim, adicionar'}
                </button>
                <button 
                    onClick={onDeclineCta}
                    disabled={isCtaLoading}
                    className="px-4 py-2 bg-slate-600 text-white font-semibold rounded-md hover:bg-slate-700 disabled:opacity-50 transition-colors"
                >
                    Não, obrigado
                </button>
            </div>
        </div>
      )}

      {/* Title Prompt */}
      {showTitlePrompt && !isLoading && (
        <div className="p-4 bg-slate-900/50 border border-indigo-700 rounded-lg text-center transition-all duration-300 ease-in-out">
            <p className="mb-3 text-slate-300">Deseja sugestões de títulos para seu vídeo?</p>
            <div className="flex justify-center gap-4">
                <button 
                    onClick={onGenerateTitles} 
                    disabled={isTitleLoading}
                    className="flex items-center justify-center px-4 py-2 bg-indigo-600 text-white font-semibold rounded-md shadow-md hover:bg-indigo-700 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all"
                >
                    {isTitleLoading ? <><Loader /> Criando...</> : 'Sim, gerar títulos'}
                </button>
                <button 
                    onClick={onDeclineTitles}
                    disabled={isTitleLoading}
                    className="px-4 py-2 bg-slate-600 text-white font-semibold rounded-md hover:bg-slate-700 disabled:opacity-50 transition-colors"
                >
                    Não, obrigado
                </button>
            </div>
        </div>
      )}

      {/* Title Suggestions Output */}
      {isTitleLoading && titleSuggestions.length === 0 && <LoadingSkeleton />}
      {titleSuggestions.length > 0 && (
        <div className="p-6 bg-slate-900/50 border border-slate-700 rounded-lg">
            <div className="flex items-center justify-center mb-4 gap-3">
              <h3 className="text-xl font-semibold text-indigo-400">💡 Sugestões de Títulos:</h3>
              {!isTitleLoading && (
                <button
                    onClick={onGenerateTitles}
                    title="Gerar novos títulos"
                    className="p-1.5 rounded-full bg-slate-700/50 hover:bg-slate-600/70 text-slate-400 hover:text-slate-200 transition-all"
                >
                    <RegenerateIcon />
                </button>
              )}
              {isTitleLoading && <div className="w-5 h-5"><Loader /></div>}
            </div>
            <ol className="space-y-3">
                {titleSuggestions.map((title, index) => (
                    <li key={index} className="p-3 bg-slate-800 rounded-md flex items-center justify-between group transition-colors hover:bg-slate-700/50">
                        <span className="text-slate-300 pr-4">{index + 1}. {title}</span>
                        <button
                            onClick={() => handleCopyTitle(title, index)}
                            title="Copiar título"
                            className="p-1.5 rounded-md text-slate-400 opacity-50 group-hover:opacity-100 group-hover:text-indigo-400 transition-all flex-shrink-0"
                            aria-label={`Copiar título ${index + 1}`}
                        >
                            {copiedTitleIndex === index ? <CheckIcon /> : <CopyIcon />}
                        </button>
                    </li>
                ))}
            </ol>
        </div>
      )}

      {/* Description Prompt */}
      {showDescriptionPrompt && !isDescriptionLoading && !isDescriptionInputVisible && (
         <div className="p-4 bg-slate-900/50 border border-green-700 rounded-lg text-center transition-all duration-300 ease-in-out">
            <p className="mb-3 text-slate-300">Deseja uma descrição para o vídeo?</p>
            <div className="flex justify-center gap-4">
                <button 
                    onClick={onAcceptDescription}
                    className="px-4 py-2 bg-green-600 text-white font-semibold rounded-md shadow-md hover:bg-green-700 transition-colors"
                >
                    Sim
                </button>
                <button 
                    onClick={onDeclineDescription}
                    className="px-4 py-2 bg-slate-600 text-white font-semibold rounded-md hover:bg-slate-700 transition-colors"
                >
                    Não
                </button>
            </div>
        </div>
      )}

      {/* Description Input */}
      {isDescriptionInputVisible && (
        <div className="p-6 bg-slate-900/50 border border-slate-700 rounded-lg">
            <label htmlFor="description-prompt" className="block text-lg font-medium text-slate-300 mb-2">
                Instruções para a Descrição:
            </label>
            <textarea
                id="description-prompt"
                rows={3}
                className="w-full bg-slate-900/70 border border-slate-600 rounded-md p-4 text-slate-200 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors placeholder-slate-500"
                placeholder="Ex: Foco no mistério do cavaleiro, usar emojis e 3 hashtags relevantes..."
                value={descriptionUserPrompt}
                onChange={(e) => setDescriptionUserPrompt(e.target.value)}
                disabled={isDescriptionLoading}
            />
            <div className="mt-4 flex justify-end">
                <button
                    onClick={onGenerateDescription}
                    disabled={isDescriptionLoading || !descriptionUserPrompt}
                    className="flex items-center justify-center px-6 py-3 bg-green-600 text-white font-semibold rounded-md shadow-md hover:bg-green-700 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all"
                >
                    {isDescriptionLoading ? <><Loader /> Gerando Descrição...</> : 'Gerar Descrição'}
                </button>
            </div>
        </div>
      )}
      
      {/* Description Output */}
      {isDescriptionLoading && !generatedDescription && <LoadingSkeleton />}
      {generatedDescription && (
        <div className="p-6 bg-slate-900/50 border border-slate-700 rounded-lg">
            <div className="relative mb-4">
              <div className="flex items-center justify-center gap-3">
                <h3 className="text-xl font-semibold text-green-400">📝 Descrição Gerada:</h3>
                {!isDescriptionLoading && (
                    <button
                        onClick={onGenerateDescription}
                        title="Gerar nova descrição"
                        className="p-1.5 rounded-full bg-slate-700/50 hover:bg-slate-600/70 text-slate-400 hover:text-slate-200 transition-all"
                    >
                        <RegenerateIcon />
                    </button>
                )}
                {isDescriptionLoading && <div className="w-5 h-5"><Loader /></div>}
              </div>
               <div className="absolute -top-2 right-0 flex items-center gap-2 z-10">
                <button
                    onClick={() => handleCopy(generatedDescription, setIsDescriptionCopied)}
                    title={isDescriptionCopied ? "Copiado!" : "Copiar descrição"}
                    className="p-2 rounded-md bg-slate-700/50 hover:bg-slate-600/70 text-slate-400 hover:text-slate-200 transition-all"
                >
                    {isDescriptionCopied ? <CheckIcon /> : <CopyIcon />}
                </button>
              </div>
            </div>
            <p className="text-slate-300 bg-slate-800 p-4 rounded-md whitespace-pre-wrap">{generatedDescription}</p>
        </div>
      )}

      {/* Tags Prompt */}
      {showTagsPrompt && !isTagsLoading && (
         <div className="p-4 bg-slate-900/50 border border-purple-700 rounded-lg text-center transition-all duration-300 ease-in-out">
            <p className="mb-3 text-slate-300">Deseja criar tags para o vídeo?</p>
            <div className="flex justify-center gap-4">
                <button 
                    onClick={onGenerateTags}
                    disabled={isTagsLoading}
                    className="flex items-center justify-center px-4 py-2 bg-purple-600 text-white font-semibold rounded-md shadow-md hover:bg-purple-700 transition-colors"
                >
                    {isTagsLoading ? <><Loader /> Criando Tags...</> : 'Sim, criar tags'}
                </button>
                <button 
                    onClick={onDeclineTags}
                    disabled={isTagsLoading}
                    className="px-4 py-2 bg-slate-600 text-white font-semibold rounded-md hover:bg-slate-700 transition-colors"
                >
                    Não
                </button>
            </div>
        </div>
      )}

      {/* Tags Output */}
      {isTagsLoading && !generatedTags && <LoadingSkeleton />}
      {generatedTags && (
        <div className="p-6 bg-slate-900/50 border border-slate-700 rounded-lg">
            <div className="relative mb-4">
              <div className="flex items-center justify-center gap-3">
                <h3 className="text-xl font-semibold text-purple-400">🏷️ Tags Otimizadas para Vídeo:</h3>
                 {!isTagsLoading && (
                    <button
                        onClick={onGenerateTags}
                        title="Gerar novas tags"
                        className="p-1.5 rounded-full bg-slate-700/50 hover:bg-slate-600/70 text-slate-400 hover:text-slate-200 transition-all"
                    >
                        <RegenerateIcon />
                    </button>
                 )}
                 {isTagsLoading && <div className="w-5 h-5"><Loader /></div>}
              </div>
               <div className="absolute -top-2 right-0 flex items-center gap-2 z-10">
                <button
                    onClick={() => handleCopy(generatedTags, setIsTagsCopied)}
                    title={isTagsCopied ? "Copiado!" : "Copiar tags"}
                    className="p-2 rounded-md bg-slate-700/50 hover:bg-slate-600/70 text-slate-400 hover:text-slate-200 transition-all"
                >
                    {isTagsCopied ? <CheckIcon /> : <CopyIcon />}
                </button>
              </div>
            </div>
            <div className="text-slate-300 bg-slate-800 p-4 rounded-md">
                <p className="whitespace-pre-wrap leading-relaxed">{generatedTags}</p>
                <div className={`mt-2 text-right text-sm font-mono ${generatedTags.length > 500 ? 'text-red-400' : 'text-slate-400'}`}>
                    {generatedTags.length} / 500 Caracteres
                </div>
            </div>
        </div>
      )}

      {/* Thumbnail Prompt */}
      {showThumbnailPrompt && !isThumbnailLoading && !isThumbnailPromptInputVisible && (
        <div className="p-4 bg-slate-900/50 border border-amber-700 rounded-lg text-center transition-all duration-300 ease-in-out">
            <p className="mb-3 text-slate-300">Deseja criar um prompt para a thumbnail do vídeo?</p>
            <div className="flex justify-center gap-4">
                <button 
                    onClick={onAcceptThumbnailPrompt}
                    className="px-4 py-2 bg-amber-600 text-white font-semibold rounded-md shadow-md hover:bg-amber-700 transition-colors"
                >
                    Sim, criar prompt
                </button>
                <button 
                    onClick={onDeclineThumbnailPrompt}
                    className="px-4 py-2 bg-slate-600 text-white font-semibold rounded-md hover:bg-slate-700 transition-colors"
                >
                    Não
                </button>
            </div>
        </div>
      )}

      {/* Thumbnail Input */}
      {isThumbnailPromptInputVisible && (
        <div className="p-6 bg-slate-900/50 border border-slate-700 rounded-lg">
            <label htmlFor="thumbnail-prompt" className="block text-lg font-medium text-slate-300 mb-2">
                Instruções para a Thumbnail:
            </label>
            <textarea
                id="thumbnail-prompt"
                rows={3}
                className="w-full bg-slate-900/70 border border-slate-600 rounded-md p-4 text-slate-200 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors placeholder-slate-500"
                placeholder="Ex: Um anjo com asas brilhantes no céu, estilo hyper-realista, com cores vibrantes..."
                value={thumbnailUserPrompt}
                onChange={(e) => setThumbnailUserPrompt(e.target.value)}
                disabled={isThumbnailLoading}
            />
            <div className="mt-4 flex justify-end">
                <button
                    onClick={onGenerateThumbnailPrompt}
                    disabled={isThumbnailLoading || !thumbnailUserPrompt}
                    className="flex items-center justify-center px-6 py-3 bg-amber-600 text-white font-semibold rounded-md shadow-md hover:bg-amber-700 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all"
                >
                    {isThumbnailLoading ? <><Loader /> Gerando Prompt...</> : 'Gerar Prompt da Thumbnail'}
                </button>
            </div>
        </div>
      )}

      {/* Thumbnail Output */}
      {isThumbnailLoading && !generatedThumbnailPrompt && <LoadingSkeleton />}
      {generatedThumbnailPrompt && (
        <div className="p-6 bg-slate-900/50 border border-slate-700 rounded-lg">
          <div className="relative mb-4">
            <div className="flex items-center justify-center gap-3">
              <h3 className="text-xl font-semibold text-amber-400">🖼️ Prompt para Thumbnail (em Inglês):</h3>
              {!isThumbnailLoading && (
                <button
                  onClick={onGenerateThumbnailPrompt}
                  title="Gerar novo prompt"
                  className="p-1.5 rounded-full bg-slate-700/50 hover:bg-slate-600/70 text-slate-400 hover:text-slate-200 transition-all"
                >
                  <RegenerateIcon />
                </button>
              )}
              {isThumbnailLoading && <div className="w-5 h-5"><Loader /></div>}
            </div>
            <div className="absolute -top-2 right-0 flex items-center gap-2 z-10">
              <button
                onClick={() => handleCopy(generatedThumbnailPrompt, setIsThumbnailPromptCopied)}
                title={isThumbnailPromptCopied ? "Copiado!" : "Copiar prompt"}
                className="p-2 rounded-md bg-slate-700/50 hover:bg-slate-600/70 text-slate-400 hover:text-slate-200 transition-all"
              >
                {isThumbnailPromptCopied ? <CheckIcon /> : <CopyIcon />}
              </button>
            </div>
          </div>
          <div className="text-slate-300 bg-slate-800 p-4 rounded-md">
            <p className="whitespace-pre-wrap leading-relaxed font-mono text-sm">{generatedThumbnailPrompt}</p>
          </div>
        </div>
      )}


      {story && !isLoading && (
        <div className="pt-6 border-t border-slate-700/50 flex justify-center">
            <button
                onClick={onStartOver}
                className="flex items-center justify-center gap-3 px-8 py-3 bg-red-800/70 text-red-200 font-semibold rounded-md shadow-md hover:bg-red-700 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300 ease-in-out transform hover:scale-105"
            >
                <StartOverIcon />
                <span>Recomeçar</span>
            </button>
        </div>
      )}
    </div>
  );
};

export default StoryOutput;