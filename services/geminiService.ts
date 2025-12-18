import { GoogleGenAI, Type } from "@google/genai";
import { QuizQuestion } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getGeminiExplanation = async (stage: string, userQuestion: string): Promise<string> => {
  const systemInstruction = `
    你是一位风趣幽默、知识渊博的半导体领域科学家，正在给初中生（13-15岁）讲解芯片制造。
    当前步骤：${stage}。
    要求：
    1. 使用生动的比喻（例如：光刻机像超精密的投影仪）。
    2. 解释 11个9、CMP、EUV 等关键概念。
    3. 鼓励探索，回答控制在 150 字内。
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userQuestion,
      config: {
        systemInstruction: systemInstruction,
        thinkingConfig: { thinkingBudget: 0 } // Flash doesn't need high budget for simple Q&A
      },
    });
    return response.text || "AI 正在思考中...";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "老师稍微有点卡壳了，请稍后再试！（网络错误）";
  }
};

export const generateQuizForStage = async (stage: string): Promise<QuizQuestion | null> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `生成一个关于芯片制造步骤"${stage}"的单项选择题，适合初中生。返回JSON格式。`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            options: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            correctAnswerIndex: { type: Type.INTEGER },
            explanation: { type: Type.STRING }
          },
          required: ["question", "options", "correctAnswerIndex", "explanation"]
        }
      }
    });

    return JSON.parse(response.text) as QuizQuestion;
  } catch (error) {
    console.error("Quiz Generation Error:", error);
    return null;
  }
};