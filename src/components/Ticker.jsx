import { useEffect, useRef, useState } from 'react';

export default function Ticker({ messages, rotateMs = 0 }) {
  const [idx, setIdx] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [fade, setFade] = useState(true);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!rotateMs || messages.length <= 1) return undefined;
    intervalRef.current = setInterval(() => {
      setFade(false);
      // re-trigger animation on next tick
      setTimeout(() => {
        setIdx((i) => (i + 1) % messages.length);
        setFade(true);
      }, 30);
    }, rotateMs);
    return () => clearInterval(intervalRef.current);
  }, [rotateMs, messages.length]);

  if (hidden) return null;
  const m = messages[idx];


return (
  <div
    className="fixed bottom-6 left-6 z-[90] flex items-center gap-3 max-w-[380px] sm:max-w-[380px] animate-ticker-in"
    style={{
      background: 'rgba(255,255,255,.96)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      border: '1px solid rgba(44,138,229,.18)',
      borderRadius: 999,
      padding: '8px 22px 8px 8px',
      boxShadow:
        '0 24px 48px -20px rgba(15,27,61,.30), 0 0 0 1px rgba(255,255,255,.5) inset',
      opacity: fade ? 1 : 0,
      transition: 'opacity .25s ease',
      maxWidth: 'min(380px, calc(100vw - 32px))',
    }}
  >
    <button
      onClick={() => {
        setHidden(true);
        if (intervalRef.current) clearInterval(intervalRef.current);
      }}
      aria-label="Close"
      className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-paper border border-rule text-muted flex items-center justify-center text-sm leading-none font-sans transition hover:bg-ink hover:text-paper hover:border-ink"
      style={{ boxShadow: '0 4px 12px -4px rgba(15,27,61,.2)' }}
    >
      ×
    </button>

    <div
      className="relative flex items-center justify-center rounded-full overflow-hidden flex-shrink-0"
      style={{
        width: 56,
        height: 56,
        background:
          'linear-gradient(135deg, #E8EEF8 0%, #DCE6F5 100%)',
      }}
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="#4361EE"
      >
        <path d="M12 2C8.69 2 6 4.69 6 8c0 4.25 6 12 6 12s6-7.75 6-12c0-3.31-2.69-6-6-6zm0 8.5A2.5 2.5 0 1 1 12 5.5a2.5 2.5 0 0 1 0 5z" />
      </svg>
    </div>

 
<div className="min-w-0">
  <div
    className="mt-1"
    style={{
      fontSize: 13.5,
      color: '#4B5563',
      lineHeight: 1.4,
    }}
    dangerouslySetInnerHTML={{ __html: m.msg }}
  />

  <div
    className="flex items-center gap-2 flex-wrap mt-1.5"
    style={{
      fontSize: 12.5,
      color: '#111827',
    }}
  >
    <span>{m.time}</span>

    <span
      className="w-1.5 h-1.5 rounded-full"
      style={{
        background: '#9CA3AF',
      }}
    />

    <span
      className="flex items-center gap-1"
      style={{
        color: '#2563EB',
        fontWeight: 600,
      }}
    >
      ✓ Verified by Proof
    </span>
  </div>
</div>


  </div>
);


}
