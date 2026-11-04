import { useEffect, useRef, useState } from 'react';
import { ArrowDown, Info, Menu, SquarePen } from 'lucide-react';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import SuggestedQuestions from './SuggestedQuestions';

const TYPING_DOT = 'size-[6px] animate-typing-bounce rounded-full bg-text-muted';

function ChatWindow({ messages, isLoading, onSend, onNewChat, responseStyle, error, onRetry, retryLabel = 'Try again', onOpenHistory, storageError, ready = true, archived = false, emptyHistory = false, sendDisabled = false, title = 'New chat', maintenance = false, cooldownSeconds = 0, headerActions, onRetryMessage }) {
  const scrollRef = useRef(null);
  const contentRef = useRef(null);
  const followLatest = useRef(true);
  const [showJump, setShowJump] = useState(false);

  useEffect(() => {
    const viewport = scrollRef.current;
    const content = contentRef.current;
    function onScroll() {
      const nearBottom = viewport.scrollHeight - viewport.scrollTop - viewport.clientHeight < 80;
      followLatest.current = nearBottom;
      setShowJump(!nearBottom);
    }
    const observer = new ResizeObserver(() => {
      if (followLatest.current) viewport.scrollTop = viewport.scrollHeight;
      setShowJump(viewport.scrollHeight - viewport.scrollTop - viewport.clientHeight >= 80);
    });
    viewport.addEventListener('scroll', onScroll, { passive: true });
    observer.observe(content);
    observer.observe(viewport);
    return () => {
      viewport.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  function jumpToLatest() {
    followLatest.current = true;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: reducedMotion ? 'instant' : 'smooth' });
  }

  useEffect(() => {
    if (scrollRef.current && followLatest.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isLoading, error]);

  const hasQuestions = messages.some((message) => message.role === 'user');
  const blocked = isLoading || sendDisabled || !ready || archived;

  return (
    <div data-chat-window className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-main-chat-bg">
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-border bg-surface px-3 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2">
          <button type="button" onClick={onOpenHistory} title="Chat history" aria-label="Open chat history" className="hidden cursor-pointer rounded-lg p-2 text-text-muted hover:bg-bg max-[900px]:block"><Menu size={20} /></button>
          <button type="button" onClick={onNewChat} title="New chat" aria-label="New chat" className="hidden cursor-pointer rounded-lg p-2 text-text-muted hover:bg-bg max-[900px]:block"><SquarePen size={18} /></button>
          <h1 title={title} className="truncate text-sm font-semibold text-text">{title}</h1>
        </div>
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">{headerActions}</div>
      </div>
      {(!ready || emptyHistory || archived || storageError) && (
        <div className="border-b border-border px-5 py-2 text-xs text-text-muted">
          {!ready && <p role="status">Loading your chats…</p>}
          {emptyHistory && <p>This chat has no saved messages. <button type="button" onClick={onNewChat} className="cursor-pointer underline">Start a new chat</button> to continue.</p>}
          {archived && <p>This older chat is read-only. Start a new chat to continue.</p>}
          {storageError && <p role="alert" className="text-error">{storageError}</p>}
        </div>
      )}
      <div className="relative flex min-h-0 flex-1 flex-col">
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-6 sm:px-6 [overflow-anchor:none]" ref={scrollRef}>
          <div ref={contentRef} className="mx-auto flex w-full max-w-3xl flex-col gap-8 pb-6">
            {!hasQuestions && !archived && !emptyHistory ? (
              <div className="flex flex-col items-center pt-[min(8vh,70px)] pb-3 text-center">
                <img src="/QuagBotLogo.png" alt="QuagBot mascot" className="mb-4 size-20 object-contain" />
                <p className="mb-2 text-xs font-semibold tracking-widest text-accent uppercase">Your Revolutionary War study companion</p>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">What will you discover today?</h2>
                <p className="mt-3 mb-5 max-w-md text-sm leading-relaxed text-text-muted">Explore the people, ideas, and turning points behind American independence.</p>
                <SuggestedQuestions onSelect={onSend} disabled={blocked} />
              </div>
            ) : messages.filter((message) => message.id !== 'welcome').map((message, index, visible) => (
              <ChatMessage key={message.id} role={message.role} text={message.text} responseStyle={responseStyle}
                onRetry={message.retryText && index === visible.length - 1 ? () => onRetryMessage?.(message) : undefined}
                retryDisabled={blocked || maintenance || cooldownSeconds > 0} />
            ))}
            {isLoading && (
              <div role="status" className="flex items-center gap-3 text-sm text-text-muted">
                <img src="/QuagBotLogo.png" alt="" className="size-8 object-contain" />
                <span>QuagBot is responding</span>
                <span aria-hidden="true" className="flex gap-1"><span className={TYPING_DOT} /><span className={`${TYPING_DOT} [animation-delay:0.15s]`} /><span className={`${TYPING_DOT} [animation-delay:0.3s]`} /></span>
              </div>
            )}
            {error && (
              <div role="alert" className="rounded-xl border border-border bg-surface p-4 text-sm">
                <p className="text-text-muted">{error}</p>
                <button type="button" onClick={onRetry} disabled={isLoading || !ready || archived || maintenance || cooldownSeconds > 0} className="mt-3 cursor-pointer rounded-lg border border-border px-3 py-2 text-sm font-medium hover:bg-bg disabled:opacity-40">{retryLabel}</button>
              </div>
            )}
          </div>
        </div>
        {showJump && <button type="button" onClick={jumpToLatest} className="absolute bottom-3 left-1/2 flex -translate-x-1/2 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-border bg-surface px-3 py-2 text-xs shadow-sm hover:bg-bg"><ArrowDown size={15} />Jump to latest</button>}
      </div>
      {(maintenance || cooldownSeconds > 0) && (
        <div role="status" className="mx-auto mt-2 flex w-[calc(100%-32px)] max-w-[736px] items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-900">
          <Info size={16} className="mt-0.5 shrink-0" />
          <p>Some features are temporarily unavailable. You can continue chatting with limited support.</p>
        </div>
      )}
      <ChatInput onSend={onSend} disabled={blocked} />
    </div>
  );
}

export default ChatWindow;
