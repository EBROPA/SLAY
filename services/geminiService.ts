import { GoogleGenAI } from "@google/genai";
import { Votes, Category, Nominee } from '../types';

export const getAICommentary = async (votes: Votes, categories: Category[]): Promise<string> => {
  if (!process.env.API_KEY) {
    return "API KEY не найден. Но Хазбик всё равно победил.";
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // Construct a summary of user's votes
  const summary = categories.map(cat => {
    const votedId = votes[cat.id];
    const nominee = cat.nominees.find(n => n.id === votedId);
    return nominee 
      ? `В категории "${cat.title}" пользователь выбрал: ${nominee.name} (${nominee.role}).`
      : `В категории "${cat.title}" пользователь воздержался.`;
  }).join('\n');

  const prompt = `
    Ты - дерзкий и смешной комментатор боев MMA и интернет-хайпа в стиле "ЧБД" или треш-тока.
    
    Вот выбор пользователя в голосовании "HYPE AWARDS: TAMAEV vs HASBIK":
    ${summary}

    Дай короткий (максимум 3 предложения), едкий и смешной комментарий по поводу этого выбора.
    Используй сленг (хайп, кринж, суета, махачкала, воздух).
    Если выбрали Хазбика - хвали. Если Тамаева - шути про шею.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Хазбик устал думать, попробуй позже.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Суета на сервере, комментатор вышел покурить.";
  }
};
