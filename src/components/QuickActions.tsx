import { useEffect, useRef, useState } from 'react';
import { Ellipsis, MessageCircle, Phone, ShoppingCart, ThumbsUp } from 'lucide-react';
import {
  STORE_FACEBOOK_URL,
  STORE_PHONE,
  STORE_PHONE_DISPLAY,
  STORE_ZALO_URL,
} from '../lib/store-logic';

const actionClass = 'flex min-h-11 w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm font-medium text-light-primary transition-colors hover:bg-sea-mist';

export default function QuickActions({ onRequestQuote }: { onRequestQuote: () => void }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) {
        setOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      setOpen(false);
      if (containerRef.current?.contains(document.activeElement)) triggerRef.current?.focus();
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  return (
    <aside
      ref={containerRef}
      aria-label="Liên hệ và đặt hàng nhanh"
      className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-[max(0.75rem,env(safe-area-inset-left))] z-30 sm:bottom-5 sm:left-5"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls="quick-contact-actions"
        onClick={() => setOpen((previous) => !previous)}
        className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-white/20 bg-sea-deep px-3.5 py-2.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-channel-blue"
      >
        <Ellipsis size={20} aria-hidden="true" />
        Thêm thao tác
      </button>

      <div
        id="quick-contact-actions"
        hidden={!open}
        className="absolute bottom-full left-0 mb-2 max-h-[calc(100dvh-5rem)] w-60 max-w-[calc(100vw-1.5rem)] overflow-y-auto rounded-lg border border-light-outline-variant bg-white p-1.5 shadow-lg"
      >
        <a className={actionClass} href={`tel:${STORE_PHONE}`} onClick={() => setOpen(false)}>
          <Phone size={18} className="shrink-0 text-fresh-green" aria-hidden="true" />
          <span>Gọi {STORE_PHONE_DISPLAY}</span>
        </a>
        <a className={actionClass} href={STORE_ZALO_URL} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
          <MessageCircle size={18} className="shrink-0 text-ocean-blue" aria-hidden="true" />
          Nhắn Zalo
        </a>
        <a className={actionClass} href={STORE_FACEBOOK_URL} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
          <ThumbsUp size={18} className="shrink-0 text-channel-blue" aria-hidden="true" />
          Facebook
        </a>
        <button
          type="button"
          className={`${actionClass} cursor-pointer`}
          onClick={() => {
            setOpen(false);
            onRequestQuote();
          }}
        >
          <ShoppingCart size={18} className="shrink-0 text-accent" aria-hidden="true" />
          Báo giá nhanh
        </button>
      </div>
    </aside>
  );
}
