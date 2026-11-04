import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export default function Dialog({ open, onClose, title, drawer = false, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return (
    <dialog ref={ref} aria-label={title} onCancel={onClose} onClose={onClose}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      className={drawer
        ? 'fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-dvh w-96 max-w-[94vw] border-l border-border bg-surface p-0 text-text shadow-xl backdrop:bg-black/30'
        : 'm-auto max-h-[90dvh] w-[440px] max-w-[94vw] rounded-2xl border border-border bg-surface p-0 text-text shadow-xl backdrop:bg-black/30'}>
      <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
        <h2 className="text-lg font-semibold">{title}</h2>
        <button type="button" autoFocus onClick={onClose} aria-label={`Close ${title.toLowerCase()}`} className="cursor-pointer rounded-lg p-2 text-text-muted hover:bg-bg"><X size={20} /></button>
      </div>
      <div className="p-5">{children}</div>
    </dialog>
  );
}
