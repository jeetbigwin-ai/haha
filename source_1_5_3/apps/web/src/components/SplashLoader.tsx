import React from 'react';
interface Props { visible: boolean; error?: string | null; onRetry?: () => void }
/** Shared CHANAD loading veil: the emblem stays still while only its outer orbit turns. */
export const SplashLoader: React.FC<Props> = ({ visible, error, onRetry }) => {
  if (!visible && !error) return null;
  return (
    <div className="bw-splash" role="status" aria-live="polite" aria-busy={!error}>
      <div className="bw-splash-crest">
        <span className="bw-splash-orbit bw-splash-orbit-one" />
        <span className="bw-splash-orbit bw-splash-orbit-two" />
        <img src="/assets/brand/chanad-c-orb.svg" alt="CHANAD" width={76} height={76} />
      </div>
      <div className="bw-splash-word">CHANAD</div>
      {error ? (
        <div className="bw-splash-error">
          <p>โหลดไม่สำเร็จ: {error}</p>
          {onRetry && <button className="bw-gold-btn" onClick={onRetry}>ลองอีกครั้ง</button>}
        </div>
      ) : <div className="bw-splash-text">กำลังเตรียมประสบการณ์ของคุณ…</div>}
    </div>
  );
};
