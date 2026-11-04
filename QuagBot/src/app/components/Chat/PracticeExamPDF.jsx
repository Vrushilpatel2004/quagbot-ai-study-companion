import React, { useState } from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import { PILL_BUTTON, FIELD, SELECT, INPUT } from './ChatSettings';
import { FileText } from 'lucide-react';
import Dialog from '../ui/Dialog';
import { buildExamPrompt } from '../../../lib/practiceExam.mjs';
export { parseMarkdownJson } from '../../../lib/practiceExam.mjs';
import PDFMarkdown from './PDFMarkdown';

// Create styles similar to React Native StyleSheet
const styles = StyleSheet.create({
  page: {
    padding: 30,
    backgroundColor: '#ffffff',
  },
  section: {
    margin: 10,
    padding: 10,
  },
  title: {
    fontSize: 24,
    marginBottom: 10,
    fontWeight: 'bold',
  },
  body: {
    fontSize: 12,
    lineHeight: 1.5,
    color: '#333333',
  },
});

// The actual PDF Structure
const PDFDocument = ({ textContent, title }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.section}>
        <Text style={styles.title}>{title}</Text>
        <PDFMarkdown text={textContent} />
      </View>
    </Page>
  </Document>
);

export function GeneratePracticeExam({ onSend, messages, disabled = false }) {
  const [isOpen, setIsOpen] = useState(false);
  const [difficulty, setDifficulty] = useState('2');
  const [questions, setQuestions] = useState('5');
  const [questionTypes, setQuestionTypes] = useState(['multiple choice']);
  const hasConversation = messages.some((message) => message.role === 'user');

  function createExam(event) {
    event.preventDefault();
    if (disabled || !hasConversation || !questionTypes.length || !Number.isInteger(Number(questions)) || Number(questions) < 1 || Number(questions) > 20) return;
    const prompt = buildExamPrompt(messages, { difficulty, questions, questionTypes });
    onSend(prompt, false, true);
    setIsOpen(false);
  }

  return (
    <>
      <button type="button" disabled={disabled || !hasConversation} title={hasConversation ? 'Create an exam from this conversation' : 'Start a conversation to create an exam'} className={`${PILL_BUTTON} border-important-border/50 bg-navbar-bg text-important-border hover:bg-[#d4ddeb]`} onClick={() => setIsOpen(true)}>
        <FileText size={16} aria-hidden="true" /><span className="max-[420px]:hidden">Create </span>exam
      </button>
      <Dialog open={isOpen} onClose={() => setIsOpen(false)} title="Create a practice exam">
        <form onSubmit={createExam}>
          <p className="text-sm text-text-muted">Turn this conversation into a study session, with questions and an answer key.</p>
          <fieldset className="my-5">
            <legend className="mb-2 text-sm font-medium">Question types</legend>
            <div className="flex flex-col gap-2">
              {['multiple choice', 'short answer', 'true/false'].map((type) => (
                <label key={type} className="flex cursor-pointer items-center gap-3 rounded-xl border border-border px-3 py-2 text-sm capitalize">
                  <input type="checkbox" className="size-4 accent-accent" checked={questionTypes.includes(type)} onChange={(event) => setQuestionTypes((previous) => event.target.checked ? [...previous, type] : previous.filter((item) => item !== type))} />{type}
                </label>
              ))}
            </div>
            {!questionTypes.length && <p role="status" className="mt-2 text-sm text-error">Choose at least one question type.</p>}
          </fieldset>
          <label className={FIELD}>Difficulty
            <select aria-label="Difficulty" className={SELECT} value={difficulty} onChange={(event) => setDifficulty(event.target.value)}>
              <option value="1">1 · Introductory</option><option value="2">2 · Easy</option><option value="3">3 · Moderate</option><option value="4">4 · Challenging</option><option value="5">5 · Advanced</option>
            </select>
          </label>
          <label className={FIELD}>Number of questions
            <input className={INPUT} type="number" required min={1} max={20} step={1} value={questions} onChange={(event) => setQuestions(event.target.value)} />
            <span className="text-xs text-text-muted">Choose between 1 and 20 questions.</span>
          </label>
          <div className="mt-5 flex justify-end gap-2">
            <button type="button" className={PILL_BUTTON} onClick={() => setIsOpen(false)}>Cancel</button>
            <button type="submit" disabled={disabled || !hasConversation || !questionTypes.length} className={`${PILL_BUTTON} border-important-border/50 bg-navbar-bg text-important-border hover:bg-[#d4ddeb]`}>Create exam</button>
          </div>
        </form>
      </Dialog>
    </>
  );
}

export default PDFDocument;
