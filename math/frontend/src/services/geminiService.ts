// frontend/src/services/geminiService.ts

// 确保这里的 URL 使用 VITE 环境变量。
// 只有在本地开发时才回退到 '/api'。
const API_BASE = import.meta.env.VITE_API_URL || '/api'; 

// 1. 生成数学题目接口
export const generateMathProblem = async (topic: string, difficulty: string) => {
  // API_BASE 现在是完整的 URL（例如：https://backend.onrender.com/api）
  const res = await fetch(`${API_BASE}/math/generate-exercise`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ topic, difficulty })
  });
  if (!res.ok) throw new Error('Failed to fetch problem');
  const json = await res.json();
  return json.data;
};

// 2. 拍照解题接口
export const solveMathFromImage = async (image: string) => {
  const res = await fetch(`${API_BASE}/vision/ocr`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ image })
  });
  if (!res.ok) throw new Error('Failed to solve image');
  const json = await res.json();
  return json.data.analysis;
};

// 3. AI 辅导接口
// 注意：当前后端 /api/chat 不是流式的，这里做个假流式适配组件
export const getTutorResponseStream = async (history: any[], message: string) => {
  const res = await fetch(`${API_BASE}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, history })
  });
  
  if (!res.ok) throw new Error('Failed to get tutor response');
  const json = await res.json();
  
  // 模拟一个生成器，适配前端组件的 await for ... 结构
  return (async function* () {
    yield { text: json.data.message };
  })();
};
