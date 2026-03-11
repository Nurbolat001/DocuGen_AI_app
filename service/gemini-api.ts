import { GoogleGenerativeAI, HarmBlockThreshold, HarmCategory } from '@google/generative-ai';

const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY ?? '';

console.log('GEMINI KEY EXISTS:', !!API_KEY);
console.log('GEMINI KEY PREFIX:', API_KEY ? API_KEY.slice(0, 6) : 'EMPTY');

function getModel() {
  if (!API_KEY) {
    throw new Error('EXPO_PUBLIC_GEMINI_API_KEY не задан. Добавьте его в .env и перезапустите Expo.');
  }

  const genAI = new GoogleGenerativeAI(API_KEY);

  return genAI.getGenerativeModel({
    model: 'gemini-2.5-flash',
    safetySettings: [
      {
        category: HarmCategory.HARM_CATEGORY_HARASSMENT,
        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
      },
      {
        category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
      },
      {
        category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
      },
      {
        category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
      },
    ],
  });
}
function getErrorMessage(error: unknown) {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  return 'Не удалось сгенерировать документ.';
}

export async function generateDocument(prompt: string): Promise<string> {
  try {
    const model = getModel();
    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

    if (!text) {
      throw new Error('Gemini вернул пустой ответ.');
    }

    return text;
  } catch (error) {
    console.error('Ошибка при генерации документа:', error);
    throw new Error(getErrorMessage(error));
  }
}

export async function testConnection(): Promise<boolean> {
  try {
    const model = getModel();
    const result = await model.generateContent('Ответь только словом ok');
    const text = result.response.text().trim().toLowerCase();
    return text.includes('ok');
  } catch (error) {
    console.error('Ошибка проверки Gemini API:', error);
    return false;
  }
}

