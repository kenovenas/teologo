import React, { useState, useCallback, useEffect } from 'react';
import { generateContent, generateCta, generateTitles, generateDescription, generateTags, enhancePrompt, generateThumbnailPrompt } from './services/geminiService';
import Header from './components/Header';
import StoryInput from './components/StoryInput';
import StoryOutput from './components/StoryOutput';
import ErrorDisplay from './components/ErrorDisplay';
import PromptEnhancementModal from './components/PromptEnhancementModal';
import ApiKeyModal from './components/ApiKeyModal';

export type GenerationType = 'story' | 'prayer';

const App: React.FC = () => {
  const [apiKey, setApiKey] = useState<string | null>(() => localStorage.getItem('gemini_api_key'));
  const [showApiKeyModal, setShowApiKeyModal] = useState<boolean>(false);

  const [prompt, setPrompt] = useState<string>('');
  const [baseStory, setBaseStory] = useState<string>('');
  const [story, setStory] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isCtaLoading, setIsCtaLoading] = useState<boolean>(false);
  const [isTitleLoading, setIsTitleLoading] = useState<boolean>(false);
  const [isDescriptionLoading, setIsDescriptionLoading] = useState<boolean>(false);
  const [isTagsLoading, setIsTagsLoading] = useState<boolean>(false);
  const [isThumbnailLoading, setIsThumbnailLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [generationType, setGenerationType] = useState<GenerationType>('story');
  const [characterLimit, setCharacterLimit] = useState<number>(1500);
  
  const [isEnhancingPrompt, setIsEnhancingPrompt] = useState<boolean>(false);
  const [showPromptEnhancementModal, setShowPromptEnhancementModal] = useState<boolean>(false);
  const [enhancedPrompt, setEnhancedPrompt] = useState<string>('');

  const [showCtaPrompt, setShowCtaPrompt] = useState<boolean>(false);
  const [ctaAdded, setCtaAdded] = useState<boolean>(false);
  const [showTitlePrompt, setShowTitlePrompt] = useState<boolean>(false);
  const [showDescriptionPrompt, setShowDescriptionPrompt] = useState<boolean>(false);
  const [isDescriptionInputVisible, setIsDescriptionInputVisible] = useState<boolean>(false);
  const [showTagsPrompt, setShowTagsPrompt] = useState<boolean>(false);
  const [showThumbnailPrompt, setShowThumbnailPrompt] = useState<boolean>(false);
  const [isThumbnailPromptInputVisible, setIsThumbnailPromptInputVisible] = useState<boolean>(false);

  const [titleSuggestions, setTitleSuggestions] = useState<string[]>([]);
  const [descriptionUserPrompt, setDescriptionUserPrompt] = useState<string>('');
  const [generatedDescription, setGeneratedDescription] = useState<string>('');
  const [generatedTags, setGeneratedTags] = useState<string>('');
  const [thumbnailUserPrompt, setThumbnailUserPrompt] = useState<string>('');
  const [generatedThumbnailPrompt, setGeneratedThumbnailPrompt] = useState<string>('');

  useEffect(() => {
    if (apiKey) {
      localStorage.setItem('gemini_api_key', apiKey);
      setShowApiKeyModal(false);
    } else {
      localStorage.removeItem('gemini_api_key');
      setShowApiKeyModal(true);
    }
  }, [apiKey]);

  const handleSaveApiKey = (key: string) => {
    setApiKey(key);
  };
  
  const handleClearApiKey = () => {
    setApiKey(null);
  };

  const resetGenerationState = () => {
    setBaseStory('');
    setStory('');
    setError(null);
    setShowCtaPrompt(false);
    setCtaAdded(false);
    setShowTitlePrompt(false);
    setShowDescriptionPrompt(false);
    setIsDescriptionInputVisible(false);
    setShowTagsPrompt(false);
    setTitleSuggestions([]);
    setGeneratedDescription('');
    setGeneratedTags('');
    setShowThumbnailPrompt(false);
    setIsThumbnailPromptInputVisible(false);
    setThumbnailUserPrompt('');
    setGeneratedThumbnailPrompt('');
  };
  
  const handleStartOver = () => {
    resetGenerationState();
    setPrompt('');
    setDescriptionUserPrompt('');
    setThumbnailUserPrompt('');
  };

  const checkApiKey = (): boolean => {
      if (!apiKey) {
          setError("Por favor, configure sua chave de API do Google AI Studio para continuar.");
          setShowApiKeyModal(true);
          return false;
      }
      return true;
  }

  const executeGeneration = useCallback(async (promptToUse: string) => {
    if (!checkApiKey() || !promptToUse.trim()) return;
    
    setIsLoading(true);
    resetGenerationState();

    try {
      const result = await generateContent(apiKey!, promptToUse, generationType, characterLimit);
      setStory(result);
      setBaseStory(result);
      setShowCtaPrompt(true);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'Ocorreu um erro desconhecido.');
      setShowCtaPrompt(false);
    } finally {
      setIsLoading(false);
    }
  }, [apiKey, generationType, characterLimit]);

  const handleDirectGeneration = useCallback(async () => {
    if (!checkApiKey() || !prompt.trim()) return;
    executeGeneration(prompt);
  }, [apiKey, prompt, executeGeneration]);

  const handleEnhancementRequest = useCallback(async () => {
    if (!checkApiKey() || !prompt.trim()) return;
    
    setError(null);
    setIsEnhancingPrompt(true);

    try {
        const enhanced = await enhancePrompt(apiKey!, prompt, generationType);
        setEnhancedPrompt(enhanced);
        setShowPromptEnhancementModal(true);
    } catch (err) {
        console.error(err);
        setError('Ocorreu um erro ao aprimorar o prompt. Por favor, tente novamente ou utilize sua ideia original.');
    } finally {
        setIsEnhancingPrompt(false);
    }
  }, [apiKey, prompt, generationType]);
  
  const handlePromptChoice = (chosenPrompt: string) => {
    setShowPromptEnhancementModal(false);
    setPrompt(chosenPrompt);
    executeGeneration(chosenPrompt);
  };

  const handleClosePromptModal = () => {
    setShowPromptEnhancementModal(false);
  };

  const handleAddCta = useCallback(async () => {
    if (!checkApiKey()) return;
    setIsCtaLoading(true);
    setError(null);
    setShowCtaPrompt(false);

    try {
      const ctaText = await generateCta(apiKey!, baseStory, generationType);
      setStory(baseStory.trim() + "\n\n" + ctaText);
      setCtaAdded(true);
    } catch (err) {
      console.error(err);
      setError("Ocorreu um erro ao gerar a CTA. Por favor, tente novamente.");
    } finally {
      setIsCtaLoading(false);
      setShowTitlePrompt(true);
    }
  }, [apiKey, baseStory, generationType]);

  const handleDeclineCta = () => {
    setShowCtaPrompt(false);
    setCtaAdded(false);
    setShowTitlePrompt(true);
  };

  const handleGenerateTitles = useCallback(async () => {
    if (!checkApiKey()) return;
    setIsTitleLoading(true);
    setShowTitlePrompt(false);
    setError(null);

    try {
        const titles = await generateTitles(apiKey!, story, generationType);
        setTitleSuggestions(titles);
    } catch (err) {
        console.error(err);
        setError("Ocorreu um erro ao gerar as sugestões de títulos.");
    } finally {
        setIsTitleLoading(false);
        setShowDescriptionPrompt(true);
    }
  }, [apiKey, story, generationType]);

  const handleDeclineTitles = () => {
    setShowTitlePrompt(false);
    setShowDescriptionPrompt(true);
  };

  const handleAcceptDescription = () => {
      setShowDescriptionPrompt(false);
      setIsDescriptionInputVisible(true);
  };

  const handleDeclineDescription = () => {
      setShowDescriptionPrompt(false);
      setIsDescriptionInputVisible(false);
      setShowTagsPrompt(true);
  };
  
  const handleGenerateDescription = useCallback(async () => {
    if (!checkApiKey() || !descriptionUserPrompt.trim()) return;

    setIsDescriptionLoading(true);
    setIsDescriptionInputVisible(false);
    setError(null);

    try {
        const description = await generateDescription(apiKey!, story, descriptionUserPrompt, generationType);
        setGeneratedDescription(description);
    } catch (err) {
        console.error(err);
        setError("Ocorreu um erro ao gerar a descrição.");
    } finally {
        setIsDescriptionLoading(false);
        setShowTagsPrompt(true);
    }
  }, [apiKey, story, generationType, descriptionUserPrompt]);

  const handleGenerateTags = useCallback(async () => {
    if (!checkApiKey()) return;
    setIsTagsLoading(true);
    setShowTagsPrompt(false);
    setError(null);
    
    try {
        const tags = await generateTags(apiKey!, story, generationType);
        setGeneratedTags(tags);
    } catch (err) {
        console.error(err);
        setError("Ocorreu um erro ao gerar as tags.");
    } finally {
        setIsTagsLoading(false);
        setShowThumbnailPrompt(true);
    }
  }, [apiKey, story, generationType]);

  const handleDeclineTags = () => {
      setShowTagsPrompt(false);
      setShowThumbnailPrompt(true);
  };

  const handleAcceptThumbnailPrompt = () => {
      setShowThumbnailPrompt(false);
      setIsThumbnailPromptInputVisible(true);
  };

  const handleDeclineThumbnailPrompt = () => {
      setShowThumbnailPrompt(false);
  };
  
  const handleGenerateThumbnailPrompt = useCallback(async () => {
    if (!checkApiKey() || !thumbnailUserPrompt.trim()) return;

    setIsThumbnailLoading(true);
    setIsThumbnailPromptInputVisible(false); 
    setError(null);

    try {
        const thumbPrompt = await generateThumbnailPrompt(apiKey!, story, titleSuggestions, generatedTags, thumbnailUserPrompt, generationType);
        setGeneratedThumbnailPrompt(thumbPrompt);
    } catch (err) {
        console.error(err);
        setError("Ocorreu um erro ao gerar o prompt da thumbnail.");
    } finally {
        setIsThumbnailLoading(false);
    }
  }, [apiKey, story, generationType, titleSuggestions, generatedTags, thumbnailUserPrompt]);


  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans p-4 sm:p-6 lg:p-8">
      {showApiKeyModal && <ApiKeyModal onSave={handleSaveApiKey} onClear={handleClearApiKey} isDismissible={!!apiKey} onClose={() => setShowApiKeyModal(false)} />}

      <div className={`container mx-auto max-w-4xl transition-opacity duration-300 ${showApiKeyModal ? 'opacity-10 pointer-events-none' : 'opacity-100'}`}>
        <Header onEditKey={() => setShowApiKeyModal(true)} />
        
        <main className="mt-8 space-y-8">
          <StoryInput
            prompt={prompt}
            setPrompt={setPrompt}
            onGenerate={handleDirectGeneration}
            onEnhance={handleEnhancementRequest}
            isLoading={isLoading || isCtaLoading || isTitleLoading || isDescriptionLoading || isTagsLoading || isThumbnailLoading}
            isEnhancingPrompt={isEnhancingPrompt}
            generationType={generationType}
            setGenerationType={setGenerationType}
            characterLimit={characterLimit}
            setCharacterLimit={setCharacterLimit}
          />
          {error && <ErrorDisplay message={error} />}
          <StoryOutput 
            story={story} 
            isLoading={isLoading} 
            showCtaPrompt={showCtaPrompt}
            isCtaLoading={isCtaLoading}
            ctaAdded={ctaAdded}
            onAddCta={handleAddCta}
            onDeclineCta={handleDeclineCta}
            showTitlePrompt={showTitlePrompt}
            isTitleLoading={isTitleLoading}
            onGenerateTitles={handleGenerateTitles}
            onDeclineTitles={handleDeclineTitles}
            titleSuggestions={titleSuggestions}
            showDescriptionPrompt={showDescriptionPrompt}
            isDescriptionInputVisible={isDescriptionInputVisible}
            isDescriptionLoading={isDescriptionLoading}
            onAcceptDescription={handleAcceptDescription}
            onDeclineDescription={handleDeclineDescription}
            onGenerateDescription={handleGenerateDescription}
            descriptionUserPrompt={descriptionUserPrompt}
            setDescriptionUserPrompt={setDescriptionUserPrompt}
            generatedDescription={generatedDescription}
            showTagsPrompt={showTagsPrompt}
            isTagsLoading={isTagsLoading}
            onGenerateTags={handleGenerateTags}
            onDeclineTags={handleDeclineTags}
            generatedTags={generatedTags}
            showThumbnailPrompt={showThumbnailPrompt}
            isThumbnailPromptInputVisible={isThumbnailPromptInputVisible}
            isThumbnailLoading={isThumbnailLoading}
            onAcceptThumbnailPrompt={handleAcceptThumbnailPrompt}
            onDeclineThumbnailPrompt={handleDeclineThumbnailPrompt}
            onGenerateThumbnailPrompt={handleGenerateThumbnailPrompt}
            thumbnailUserPrompt={thumbnailUserPrompt}
            setThumbnailUserPrompt={setThumbnailUserPrompt}
            generatedThumbnailPrompt={generatedThumbnailPrompt}
            onStartOver={handleStartOver}
          />
        </main>
        <footer className="text-center mt-12 text-slate-500 text-sm">
          <p>Powered by Google Gemini</p>
        </footer>
      </div>
      {showPromptEnhancementModal && (
        <PromptEnhancementModal
            originalPrompt={prompt}
            enhancedPrompt={enhancedPrompt}
            onConfirm={handlePromptChoice}
            onClose={handleClosePromptModal}
            generationType={generationType}
        />
      )}
    </div>
  );
};

export default App;