import { ArrowUp } from 'lucide-react';
import { useLayoutEffect, useRef, useState } from 'react';

function ChatInput({ onSend, disabled }) {
  const [value, setValue] = useState('');
  const textareaRef = useRef(null);

  useLayoutEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    function resize() {
      textarea.style.height = 'auto';
      textarea.style.height = `${textarea.scrollHeight + 2}px`;
    }

    resize();
    const observer = new ResizeObserver(() => {
      if (textarea.clientWidth !== lastWidth) {
        lastWidth = textarea.clientWidth;
        resize();
      }
    });
    let lastWidth = textarea.clientWidth;
    observer.observe(textarea);
    return () => observer.disconnect();
  }, [value]);

  function submit() {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed, false);
    setValue('');
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      submit();
    }
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))]">
      <div className="flex items-end gap-2 rounded-2xl border border-border bg-surface p-2.5 shadow-sm transition-shadow focus-within:border-accent/60 focus-within:ring-2 focus-within:ring-accent/10">
      <textarea
        ref={textareaRef}
        aria-label="Chat message"
        className="max-h-[160px] min-w-0 flex-1 resize-none overflow-y-auto bg-transparent px-3 py-2 text-[16px] leading-[1.5] text-text outline-none"
        placeholder="Ask about the American Revolution…"
        rows={1}
        maxLength={10000}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button
        type="button"
        aria-label="Send message" title="Send message"
        className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-accent text-accent-contrast enabled:hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-40"
        onClick={submit}
        disabled={disabled || !value.trim()}
      >
        <ArrowUp size={20} aria-hidden="true" />
      </button>
      </div>
      <p className="mt-2 text-center text-[11px] text-text-muted"><span className="max-[600px]:hidden">Enter to send · Shift + Enter for a new line · </span>QuagBot can make mistakes. Check important facts.</p>
    </div>
  );
}

export default ChatInput;
