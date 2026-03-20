import { GoogleGenerativeAI } from '@google/genai';

export async function POST(req) {
  try {
    const { message } = await req.json();

    // 1. 初始化，唔使加版本，由 SDK 處理
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    // 2. 指定使用 1.5-flash，並強制使用 v1beta 接口 (呢個接口對 1.5 最穩定)
    const model = genAI.getGenerativeModel(
      { model: 'gemini-2.0-flash' }
    );

    const prompt = `你依家係一個專業、有耐性嘅香港小學數學老師。
    請用繁體中文（可夾雜少少廣東話）解答以下問題：\n\n學生問題：${message}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return new Response(JSON.stringify({ text }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Vercel Error:', error.message);
    return new Response(
      JSON.stringify({
        error: '阿 Sir 搵緊書，請等陣！',
        details: error.message,
      }),
      { status: 500 }
    );
  }
}
