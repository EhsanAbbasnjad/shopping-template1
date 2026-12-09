import { useEffect, useRef, useState } from 'react';
import Hero from './components/Hero';
import LoadingScreen from './components/LoadingScreen';
import { Campaign, Lookbook, Performance, Story } from './components/Editorial';
import Collection from './components/Collection';
import ShopDialog from './components/ShopDialog';
import { collection } from './data/content';

function useLocalList(key) {
  const [list, setList] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(saved) ? saved : [];
    } catch { return []; }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(list)); } catch { /* In-memory mode in private browsers. */ }
  }, [key, list]);
  return [list, setList];
}

export default function App() {
  const frame = useRef(null);
  const [ready, setReady] = useState(false);
  const [panel, setPanel] = useState(null);
  const [filter, setFilter] = useState('');
  const [saved, setSaved] = useLocalList('vexo-saved');
  const [bag, setBag] = useLocalList('vexo-bag');
  const bagCount = bag.reduce((count, item) => count + item.quantity, 0);

  function browse(category = 'All') {
    setPanel(null);
    setFilter(category === 'All' ? '' : category);
    requestAnimationFrame(() => {
      const section = document.getElementById('collection');
      const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
      section.scrollIntoView({ behavior, block: 'start' });
      section.querySelector('h2').focus({ preventScroll: true });
    });
  }

  function adjust(productId, size, delta) {
    setBag(items => {
      const matches = item => item.productId === productId && item.size === size;
      if (!items.some(matches)) {
        return delta > 0 ? [...items, { productId, size, quantity: delta }] : items;
      }
      return items.map(item => matches(item) ? { ...item, quantity: item.quantity + delta } : item)
        .filter(item => item.quantity > 0);
    });
  }

  return (
    <div className="mat" onWheel={event => {
      if (ready && event.target === event.currentTarget && !event.ctrlKey) {
        frame.current.scrollBy(0, event.deltaY * (event.deltaMode === 1 ? 16 : 1));
      }
    }}>
      {!ready && <LoadingScreen frame={frame} onReady={setReady} />}
      {ready && <a className="skip-link" href="#collection">Skip to collection</a>}
      <main className="stage" data-loading={!ready} inert={!ready} ref={frame} tabIndex={0} aria-label="LUCIFER collection and lookbook">
        <Hero onOpenCollection={browse} onOpenBag={() => setPanel({ type: 'bag' })}
          onOpenAccount={() => setPanel({ type: 'account' })} bagCount={bagCount} />
        <Story />
        <Performance onOpenCollection={browse} />
        <Campaign />
        <Collection filter={filter} onClear={() => browse()} onBrands={() => setPanel({ type: 'brands' })}
          onProduct={product => setPanel({ type: 'product', product })} saved={saved}
          onToggle={id => setSaved(items => items.includes(id) ? items.filter(item => item !== id) : [...items, id])} />
        <Lookbook />
      </main>
      <ShopDialog panel={panel} onClose={() => setPanel(null)} onSelectBrand={browse} onBrowse={() => browse()}
        products={collection.products} bag={bag} onAdjust={adjust} onAdd={(id, size) => {
          adjust(id, size, 1);
          setPanel({ type: 'bag' });
        }} />
    </div>
  );
}
