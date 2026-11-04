import test from 'node:test';
import assert from 'node:assert/strict';
import { getScopeReply, SCOPE_MESSAGE } from '../src/lib/chatScope.mjs';

test('clearly unrelated requests receive a scope message', () => {
  for (const question of ['What is the weather?', 'Write Python code', 'Explain calculus', 'Tell me about World War II', 'What caused the Civil War?']) {
    assert.equal(getScopeReply(question), SCOPE_MESSAGE);
  }
});
test('related comparisons and ambiguous follow-ups remain available to the AI', () => {
  for (const question of ['Compare the French Revolution with the American Revolution', 'How did weather affect Yorktown?', 'Who was George Washington?', 'Tell me more', 'What were the economic causes?']) {
    assert.equal(getScopeReply(question), null);
  }
});
