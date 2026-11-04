import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Download, FileText, RotateCcw } from 'lucide-react';
import MarkdownMessage from './MarkdownMessage';
import { PDFDownloadLink } from '@react-pdf/renderer';
import PDFDocument from './PracticeExamPDF';
import { readPracticeExam } from '../../../lib/practiceExam.mjs';

function ChatMessage({ role, text, responseStyle, onRetry, retryDisabled = false }) {
  const isUser = role === 'user';
  const exam = isUser ? null : readPracticeExam(text);
  if (isUser) return (
    <div className="flex justify-end">
      <div className="max-w-[85%] rounded-2xl rounded-br-md bg-user-bubble/10 px-4 py-3 leading-relaxed whitespace-pre-wrap text-text [overflow-wrap:anywhere]" style={{ fontSize: responseStyle.fontSize, fontFamily: responseStyle.fontFamily }}>{text}</div>
    </div>
  );
  return (
    <div className="flex items-start gap-3">
      <img src="/QuagBotLogo.png" alt="" className="mt-1 size-8 shrink-0 rounded-full bg-quagbot-bubble object-contain" />
      <div className="min-w-0 flex-1">
        <p className="mb-2 text-xs font-semibold text-text-muted">QuagBot</p>
        {exam ? (
          <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
            <div className="mb-3 flex items-center gap-2 text-xs font-medium text-text-muted"><FileText size={17} />Practice exam</div>
            <h2 className="text-lg font-semibold">{exam.title}</h2>
            <p className="mt-2 text-sm text-text-muted">Your study questions and answer key are ready.</p>
            <PDFDownloadLink document={<PDFDocument title={exam.title} textContent={exam.text} />} fileName={`${exam.title.replace(/[^a-zA-Z0-9 _-]/g, '').slice(0, 80) || 'Practice exam'}.pdf`} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2 text-sm font-medium text-white hover:brightness-95">
              {({ loading, error }) => <><Download size={16} />{error ? 'PDF unavailable' : loading ? 'Preparing PDF…' : 'Download PDF'}</>}
            </PDFDownloadLink>
            <details className="mt-4 text-sm"><summary className="cursor-pointer text-text-muted">View questions and answers</summary><div className="mt-3" style={responseStyle}><MarkdownMessage text={exam.text} /></div></details>
          </div>
        ) : <div className="leading-[1.75] [overflow-wrap:anywhere]" style={responseStyle}><MarkdownMessage text={text} /></div>}
        <div className="mt-3 flex items-center gap-3">
          <CopyButton text={exam ? `${exam.title}\n\n${exam.text}` : text} />
          {onRetry && <button type="button" onClick={onRetry} disabled={retryDisabled} className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1 text-xs text-text-muted hover:bg-navbar-bg disabled:opacity-40"><RotateCcw size={14} />Try again</button>}
        </div>
      </div>
    </div>
  );
}

function CopyButton({ text }) {
  const [status, setStatus] = useState('');
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copyText() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(text);
      setStatus('Copied');
    } catch {
      setStatus('Could not copy. Select the text to copy it.');
    }
    timer.current = setTimeout(() => setStatus(''), 2500);
  }
  return (
    <div className="flex items-center gap-2 text-xs text-text-muted">
      <button type="button" onClick={copyText} aria-label="Copy response" title="Copy response" className="cursor-pointer rounded-lg p-1.5 hover:bg-navbar-bg">{status === 'Copied' ? <Check size={15} /> : <Copy size={15} />}</button>
      <span role="status">{status}</span>
    </div>
  );
}

export default ChatMessage;
