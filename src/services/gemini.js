// Live Gemini requests need an authenticated backend that holds the key.
export async function askGemini() {
  throw new Error('Gemini ยังไม่พร้อมใช้งานในโหมดเดโม');
}

export async function askGeminiOnce(prompt) {
  return askGemini([{ from: 'user', text: prompt }], '');
}
