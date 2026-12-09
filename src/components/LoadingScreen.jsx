import { useEffect, useState } from 'react';
import { lookbook } from '../data/content';
import { hero } from '../data/hero';

export default function LoadingScreen({ frame, onReady }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let active = true;
    const images = [...frame.current.querySelectorAll('img')];
    const masks = [...new Set(lookbook.looks.map(look => look.mask).filter(Boolean))];
    const assets = [
      ...images.map(image => image.decode()),
      ...masks.map(src => {
        const image = new Image();
        image.src = src;
        return image.decode();
      }),
      document.fonts.load('400 24px "Vexo Stencil"'),
    ];
    let settled = 0;
    async function track(asset) {
      try { await asset; } catch { /* A missing asset must not block the storefront. */ }
      if (active) setProgress(++settled / assets.length);
    }
    const finish = () => {
      if (!active) return;
      clearTimeout(deadline);
      onReady(true);
    };
    const deadline = setTimeout(finish, 15000);
    Promise.all([Promise.all(assets.map(track)), new Promise(resolve => setTimeout(resolve, 480))]).then(finish);
    return () => { active = false; clearTimeout(deadline); };
  }, [frame, onReady]);

  return (
    <div className="loading-screen" role="status" aria-label="Loading the collection">
      <div className="loading-frame">
        <div className="loading-mark" aria-hidden="true">{hero.brand}</div>
        <div className="loading-track" aria-hidden="true">
          <div className="loading-fill" style={{ transform: `scaleX(${progress})` }} />
        </div>
      </div>
    </div>
  );
}
