export function parseMarkdownJson(value) {
  const match = value.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  return JSON.parse((match ? match[1] : value).trim());
}

export function readPracticeExam(value) {
  if (typeof value !== 'string' || !value.trimStart().startsWith('```json')) return null;
  try {
    const exam = parseMarkdownJson(value);
    return exam?.isValid === true && typeof exam.title === 'string' && typeof exam.text === 'string' ? exam : null;
  } catch {
    return null;
  }
}

export function buildExamPrompt(messages, { difficulty, questions, questionTypes }) {
  const count = Number(questions);
  const level = Number(difficulty);
  const allowed = ['multiple choice', 'short answer', 'true/false'];
  if (!Number.isInteger(count) || count < 1 || count > 20 || !Number.isInteger(level) || level < 1 || level > 5 || !questionTypes.length || questionTypes.some((type) => !allowed.includes(type))) {
    throw new Error('Choose valid exam settings.');
  }
  // Keep exam requests below the API's 10,000-character limit, prioritizing recent turns.
  const conversation = messages.filter((message) => message.id !== 'welcome' && !message.retryText)
    .map((message) => `${message.role}: ${message.text}`).join('\n\n').slice(-8500);
  return `Generate a practice exam based on the topics discussed in this conversation. Difficulty: ${level} out of 5. Number of questions: ${count}. Question types: ${questionTypes.join(', ')}. Include an answer key at the end. Return JSON with title (string), text (Markdown string), and isValid (boolean). If there is insufficient content, return isValid: false with blank title and text.\n\n${conversation}`;
}
