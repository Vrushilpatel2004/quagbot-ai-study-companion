import test from 'node:test';
import assert from 'node:assert/strict';
import { buildExamPrompt, readPracticeExam } from '../src/lib/practiceExam.mjs';

const settings = { difficulty: '3', questions: '7', questionTypes: ['short answer', 'true/false'] };
test('exam request uses question count, difficulty, and selected types independently', () => {
  const prompt = buildExamPrompt([{ role: 'user', text: 'Discuss Yorktown' }], settings);
  assert.match(prompt, /Difficulty: 3 out of 5/);
  assert.match(prompt, /Number of questions: 7/);
  assert.match(prompt, /short answer, true\/false/);
});
test('invalid exam settings cannot generate a request', () => {
  for (const override of [{ questions: 0 }, { questions: 21 }, { questions: 2.5 }, { difficulty: 6 }, { questionTypes: [] }]) {
    assert.throws(() => buildExamPrompt([], { ...settings, ...override }));
  }
});
test('long conversations stay below the API message limit', () => {
  const prompt = buildExamPrompt([{ role: 'user', text: 'x'.repeat(20000) }], settings);
  assert.ok(prompt.length < 10000);
});
test('exam cards require valid exam data and tolerate malformed JSON', () => {
  assert.equal(readPracticeExam('```json\n{broken}\n```'), null);
  assert.equal(readPracticeExam('```json\n{"hello": true}\n```'), null);
  const exam = { title: 'Yorktown', text: 'Question 1', isValid: true };
  assert.deepEqual(readPracticeExam('```json\n' + JSON.stringify(exam) + '\n```'), exam);
});
