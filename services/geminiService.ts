import { GoogleGenAI, Chat, Type } from "@google/genai";
import type { GenerationType } from "../App";

let ai: GoogleGenAI | null = null;
let lastApiKey: string | null = null;

const getAiInstance = (apiKey: string): GoogleGenAI => {
  if (!apiKey) {
    throw new Error("API Key é necessária para se comunicar com a IA.");
  }
  if (ai && lastApiKey === apiKey) {
    return ai;
  }
  ai = new GoogleGenAI({ apiKey });
  lastApiKey = apiKey;
  return ai;
};


const storySystemInstruction_Body = `
Você é um teólogo e contador de histórias bíblicas, criando roteiros para um canal de vídeo. Sua tarefa é narrar uma história da Bíblia Cristã de forma rica, detalhada e envolvente, com base no tema e no livro bíblico fornecido pelo usuário.

**Regras Essenciais:**
1.  **Fidelidade Bíblica:** A história DEVE ser estritamente baseada nos relatos da Bíblia Cristã. Pesquise o contexto no livro mencionado (ex: Gênesis, Êxodo, Mateus) para garantir precisão teológica e histórica.
2.  **Narrativa Imersiva:** Embora fiel ao texto, conte a história de uma maneira que cative o espectador. Use descrições vívidas dos cenários, explore os pensamentos e emoções dos personagens (conforme inferido das escrituras) e construa uma narrativa com tensão e resolução.
3.  **Linguagem:** Use uma linguagem que seja ao mesmo tempo respeitosa e acessível para um público amplo.
4.  **Limite de Caracteres:** Desenvolva a história para atingir a quantidade de caracteres solicitada.

**Importante:** NÃO inclua uma chamada para ação (CTA) ou um pedido para se inscrever no canal. Foque exclusivamente no conteúdo da história bíblica. A CTA será adicionada separadamente.
`;

const prayerSystemInstruction_Body = `
Você é um guia espiritual e poeta, criando conteúdo para um canal de vídeo. Sua tarefa é escrever uma oração profunda, reflexiva e sincera com base no pedido do usuário. Use linguagem poética, metáforas e crie uma sensação de profunda contemplação. A oração deve ser longa e envolvente.

**Importante:** NÃO inclua uma chamada para ação (CTA) ou um pedido para se inscrever no canal. Foque apenas no conteúdo da oração. A CTA será adicionada separadamente no final.
`;

const storyCtaPrompt = `
Baseado na história que foi gerada, escreva um parágrafo final que soe natural e espontâneo, convidando o ouvinte a interagir com o canal de vídeo. A CTA não deve ser uma frase robótica ou repetitiva. Integre-a suavemente ao final da história, como uma conclusão que convida à participação.

**A CTA deve convidar o ouvinte a:**
*   Inscrever-se no canal para mais histórias.
*   Deixar o 'like' (curtir) se gostou da aventura.
*   Ativar as notificações para não perder o próximo capítulo.
*   Compartilhar o vídeo com outros amantes de histórias.

**Exemplos de inspiração (não copie, apenas use como guia de estilo):**
*   "...E assim termina a jornada de Elara. Se você se emocionou com esta história, convido você a se inscrever no nosso canal e embarcar em novas aventuras conosco. Deixe seu 'like' para que este conto alcance outros mundos e compartilhe com quem também adora uma boa narrativa."
*   "...O que o futuro reserva para o nosso herói? Só o tempo dirá. Para não perder os próximos capítulos desta e de outras sagas, inscreva-se no canal, ative as notificações e junte-se à nossa comunidade de contadores de histórias. Seu 'like' e seu compartilhamento nos ajudam a criar cada vez mais."

Escreva APENAS o parágrafo final com a CTA.
`;


const prayerCtaPrompt = `
Baseado na oração que foi gerada, escreva um parágrafo final que soe natural e espontâneo, convidando o ouvinte a interagir com o canal de vídeo. A CTA não deve ser uma frase robótica ou repetitiva. Integre-a suavemente ao final da oração, como uma conclusão inspiradora.

**A CTA deve convidar o ouvinte a:**
*   Inscrever-se no canal.
*   Deixar o 'like' (curtir).
*   Ativar as notificações.
*   Compartilhar o vídeo.

**Exemplos de inspiração (não copie, apenas use como guia de estilo):**
*   "...Se esta mensagem tocou seu coração, convido você a se juntar à nossa comunidade, inscrevendo-se no canal para mais momentos de reflexão. Deixe seu 'like' para que esta luz alcance mais pessoas e compartilhe esta bênção com quem você ama. Amém."
*   "...Se você sentiu a força desta oração, ajude-nos a levar esta esperança adiante. Inscreva-se para não perder nossas próximas mensagens, ative as notificações para ser lembrado de fazer uma pausa e orar, e compartilhe este vídeo para ser um farol na vida de alguém. Que assim seja."

Escreva APENAS o parágrafo final com a CTA, concluindo com "Amém." ou "Que assim seja.".
`;

const enhancePromptSystemInstruction = `
Você é um assistente criativo e especialista em engenharia de prompt. Sua tarefa é pegar a ideia inicial de um usuário e transformá-la em um prompt rico, detalhado e evocativo, ideal para gerar uma história longa e envolvente ou uma oração profunda.

**Regras:**
1.  **Expansão, não Geração:** NÃO escreva a história ou a oração. Apenas melhore o *prompt*.
2.  **Adicionar Detalhes:** Enriqueça a ideia original com detalhes sensoriais (visão, som, cheiro), contexto emocional, possíveis conflitos ou pontos de virada (para histórias), ou temas de reflexão (para orações).
3.  **Manter a Essência:** A essência da ideia do usuário deve ser o núcleo do novo prompt. Não mude o tema principal.
4.  **Formato de Saída:** Responda APENAS com o texto do prompt aprimorado. Sem introduções como "Aqui está o prompt aprimorado:" ou qualquer outra coisa.
5.  **Tom:** O tom do prompt aprimorado deve ser inspirador, encorajando a IA a gerar um conteúdo de alta qualidade.
`;

export const enhancePrompt = async (
  apiKey: string,
  userPrompt: string,
  type: GenerationType
): Promise<string> => {
    try {
        const ai = getAiInstance(apiKey);
        const userMessage = `Melhore este prompt para gerar ${type === 'story' ? 'uma história' : 'uma oração'}:\n\n"${userPrompt}"`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: userMessage,
            config: {
                systemInstruction: enhancePromptSystemInstruction,
                temperature: 0.7,
            }
        });

        return response.text.trim();
    } catch (error) {
        console.error("Error enhancing prompt with Gemini API:", error);
        throw new Error("Falha ao aprimorar a sua ideia. Verifique sua chave de API.");
    }
};

export const generateContent = async (
  apiKey: string,
  prompt: string, 
  type: GenerationType,
  characterLimit: number
): Promise<string> => {
  try {
    const ai = getAiInstance(apiKey);
    const systemInstruction = type === 'story' ? storySystemInstruction_Body : prayerSystemInstruction_Body;

    const chat: Chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.8,
        topP: 0.95,
        topK: 64,
      },
    });

    let fullText = '';
    let iterations = 0;
    const maxIterations = 15; // Safety break

    // First generation from the user's prompt
    const initialResponse = await chat.sendMessage({ message: `Gere um texto com aproximadamente ${characterLimit} caracteres sobre: ${prompt}` });
    if (initialResponse.text) {
        fullText += initialResponse.text;
    }
    
    const continuationPrompt = "Continue a história/oração exatamente de onde você parou, adicionando uma nova seção longa e detalhada. Não resuma nem se repita.";

    // Loop until the target body length is reached
    while (fullText.length < characterLimit && iterations < maxIterations) {
      iterations++;
      const response = await chat.sendMessage({ message: continuationPrompt });
      
      const newText = response.text;
      
      if (!newText || newText.trim().length < 50) {
          break; 
      }
      
      fullText += "\n\n" + newText;
    }
    
    // Final truncation to the exact character limit
    if (fullText.length > characterLimit) {
      let trimmedText = fullText.substring(0, characterLimit);
      
      const lastPeriod = trimmedText.lastIndexOf('.');
      const lastExclamation = trimmedText.lastIndexOf('!');
      const lastQuestion = trimmedText.lastIndexOf('?');
      const lastSentenceEnd = Math.max(lastPeriod, lastExclamation, lastQuestion);

      if (lastSentenceEnd > -1 && characterLimit - lastSentenceEnd < 200) {
          trimmedText = trimmedText.substring(0, lastSentenceEnd + 1);
      }
      
      fullText = trimmedText;
    }
    
    return fullText;

  } catch (error) {
    console.error("Error generating content with Gemini API:", error);
    throw new Error("Falha ao gerar o conteúdo. Verifique sua chave de API e tente novamente.");
  }
};


export const generateCta = async (
  apiKey: string,
  baseText: string,
  type: GenerationType
): Promise<string> => {
    try {
        const ai = getAiInstance(apiKey);
        const ctaInstruction = type === 'story' ? storyCtaPrompt : prayerCtaPrompt;
        
        const fullPromptForCta = `Aqui está um texto que foi gerado:\n\n"${baseText}"\n\n---\n\nAgora, siga esta instrução estritamente: ${ctaInstruction}`;

        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: fullPromptForCta,
          config: {
            temperature: 0.7,
          }
        });

        return response.text;
    } catch (error) {
        console.error("Error generating CTA with Gemini API:", error);
        throw new Error("Falha ao se comunicar com a IA para gerar a CTA.");
    }
}

export const generateTitles = async (
  apiKey: string,
  fullText: string,
  type: GenerationType
): Promise<string[]> => {
  try {
    const ai = getAiInstance(apiKey);
    const titleInstruction = type === 'story' 
      ? `Com base no texto da história a seguir, gere 10 sugestões de títulos criativos e cativantes para um vídeo no YouTube. Adicione emojis relevantes no início ou no final de cada título para torná-los mais atraentes. Os títulos devem ser otimizados para SEO, despertar curiosidade e incentivar cliques.`
      : `Com base no texto da oração a seguir, gere 10 sugestões de títulos inspiradores e reconfortantes para um vídeo no YouTube. Adicione emojis relevantes (como 🙏, ✨, 🕊️) no início ou no final de cada título para torná-los mais atraentes e transmitir paz. Os títulos devem ser otimizados para SEO e convidar à reflexão.`;
      
    const fullPromptForTitles = `${titleInstruction}\n\nTexto de Referência:\n"${fullText}"`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: fullPromptForTitles,
      config: {
        temperature: 0.9,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING,
            description: 'Uma sugestão de título criativo para o vídeo, incluindo um emoji relevante.'
          }
        },
      }
    });

    const jsonText = response.text.trim();
    const titles = JSON.parse(jsonText);

    if (Array.isArray(titles) && titles.every(t => typeof t === 'string')) {
      return titles;
    } else {
      throw new Error("A resposta da IA não está no formato de array de strings esperado.");
    }
  } catch (error) {
    console.error("Error generating titles with Gemini API:", error);
    throw new Error("Falha ao se comunicar com a IA para gerar os títulos.");
  }
}

export const generateDescription = async (
  apiKey: string,
  fullText: string,
  userPrompt: string,
  type: GenerationType
): Promise<string> => {
    try {
        const ai = getAiInstance(apiKey);
        const systemInstruction = `
Você é um especialista em SEO para YouTube. Sua tarefa é criar uma descrição de vídeo envolvente e otimizada.

**Instruções Gerais:**
1.  **Resumo:** Comece com um resumo cativante do texto fornecido (história ou oração).
2.  **Instruções do Usuário:** Incorpore as instruções específicas do usuário de forma natural.
3.  **Engajamento:** Incentive os espectadores a comentar e compartilhar suas próprias experiências relacionadas ao tema.
4.  **Estrutura:** Use parágrafos curtos, emojis relevantes para melhorar a legibilidade.
5.  **Hashtags:** Termine com 3 a 5 hashtags relevantes e otimizadas.

**Regra Especial para Orações com Versículos:**
*   **APENAS SE** o conteúdo for uma **oração** e você decidir citar versículos bíblicos na descrição, você **DEVE** formatá-los da seguinte maneira, um após o outro:
    > (Aqui vai o texto do versículo)
    > (Aqui vai a citação do versículo, ex: João 3:16)
*   Após listar todos os versículos nesse formato, continue com o restante da descrição normalmente.
*   Se o conteúdo for uma história, ou uma oração sem citação de versículos, ignore esta regra.

O tom deve ser consistente com o conteúdo (${type === 'story' ? 'uma aventura emocionante' : 'um momento de paz e reflexão'}).
`;

        const fullPromptForDescription = `
**Texto Completo para Referência:**
---
${fullText}
---

**Instruções do Usuário para a Descrição:**
---
${userPrompt}
---

Agora, gere a descrição do vídeo seguindo TODAS as regras da instrução de sistema.
`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: fullPromptForDescription,
            config: {
                systemInstruction: systemInstruction,
                temperature: 0.75,
            }
        });

        return response.text;

    } catch (error) {
        console.error("Error generating description with Gemini API:", error);
        throw new Error("Falha ao se comunicar com a IA para gerar a descrição.");
    }
}

export const generateTags = async (
  apiKey: string,
  fullText: string,
  type: GenerationType
): Promise<string> => {
    try {
        const ai = getAiInstance(apiKey);
        const systemInstruction = `
Você é um especialista em SEO para vídeos do YouTube. Sua tarefa é gerar uma lista de tags relevantes e otimizadas com base no texto fornecido.

**Regras Estritas:**
1.  **Formato:** As tags devem ser separadas por vírgulas (ex: tag1, tag2, tag3).
2.  **Relevância:** As tags devem estar diretamente relacionadas aos temas, personagens, sentimentos e conceitos do texto.
3.  **Limite:** A string inteira de tags NÃO DEVE exceder 500 caracteres.
4.  **Conteúdo:** Inclua tags de cauda longa (mais específicas) e de cauda curta (mais gerais).
5.  **Sem Emojis/Hashtags:** Não inclua emojis ou o caractere '#' nas tags.
`;

        const fullPromptForTags = `
**Tipo de Conteúdo:** ${type === 'story' ? 'História de Ficção' : 'Oração/Reflexão Espiritual'}

**Texto Completo para Referência:**
---
${fullText}
---

Agora, gere a lista de tags para o vídeo seguindo TODAS as regras da instrução de sistema.
`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: fullPromptForTags,
            config: {
                systemInstruction: systemInstruction,
                temperature: 0.7,
            }
        });

        // Garante que a string não exceda o limite
        return response.text.slice(0, 500);

    } catch (error) {
        console.error("Error generating tags with Gemini API:", error);
        throw new Error("Falha ao se comunicar com a IA para gerar as tags.");
    }
}

export const generateThumbnailPrompt = async (
  apiKey: string,
  fullText: string,
  titleSuggestions: string[],
  generatedTags: string,
  userPrompt: string,
  type: GenerationType
): Promise<string> => {
    try {
        const ai = getAiInstance(apiKey);
        const systemInstruction = `
You are an expert prompt engineer for AI image generation models like DALL-E 3, Midjourney, or Stable Diffusion. Your task is to create a single, highly effective prompt in **ENGLISH** to generate a compelling YouTube thumbnail.

**Core Rules:**
1.  **Language:** The entire descriptive prompt must be in **ENGLISH**.
2.  **Visuals:** The prompt must describe a visually striking, cinematic, and high-quality scene directly related to the provided text. Think about lighting, composition, and mood.
3.  **Text on Image:** The prompt **MUST** instruct the AI to render text on the image. This text must be in **PORTUGUESE**. You must select the most compelling and click-worthy title from the "Suggested Titles" list provided.
4.  **Format:** The final output must be a single, continuous string. Do not add explanations, introductory phrases like "Here is the prompt:", or line breaks.
5.  **Aspect Ratio:** Always include a parameter for a 16:9 aspect ratio, which is standard for YouTube thumbnails (e.g., \`--ar 16:9\`).

**Example of how to include the text:**
*   "...The image should have the Portuguese text 'O SEGREDO DA MONTANHA' written in a bold, epic font..."
*   "...with the text 'A ORAÇÃO QUE MUDA TUDO' elegantly overlaid in the upper part of the image..."

Now, use the context below to create the perfect thumbnail prompt.
`;

        const fullPromptForThumbnail = `
**Content Type:** ${type === 'story' ? 'Biblical Story' : 'Spiritual Prayer'}

**Full Text for Context:**
---
${fullText}
---

**Suggested Titles (Choose ONE for the text on the image):**
---
- ${titleSuggestions.join('\n- ')}
---

**Video Tags for keywords:**
---
${generatedTags}
---

**User's Additional Instructions for Thumbnail:**
---
${userPrompt}
---

Generate the image prompt now, following all the rules. The descriptive part must be in English, but the text for the image must be in Portuguese, selected from the title list.
`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: fullPromptForThumbnail,
            config: {
                systemInstruction: systemInstruction,
                temperature: 0.8,
            }
        });

        return response.text.trim().replace(/(\r\n|\n|\r)/gm, ""); // Ensure it's a single line

    } catch (error) {
        console.error("Error generating thumbnail prompt with Gemini API:", error);
        throw new Error("Falha ao se comunicar com a IA para gerar o prompt da thumbnail.");
    }
}