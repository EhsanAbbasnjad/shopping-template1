import { collection, shop } from '../data/content';
import { HeadingLines, useEntrance } from './Editorial';
import '../styles/collection.css';

function Heart({ saved }) {
  return <svg viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor"
    strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 20.25 3.9 12.5C-1 7.4 5.7.4 11 5.7l1 1 1-1C18.3.4 25 7.4 20.1 12.5Z" />
  </svg>;
}

function ProductCard({ product, index, saved, onToggle, onOpen }) {
  const card = useEntrance();
  return (
    <article ref={card} className="product-card" style={{ '--column': index % 4 }}>
      <button type="button" className="product-open" onClick={() => onOpen(product)}
        aria-label={`View ${product.name}, ${shop.price(product.price)}`}>
        <img src={product.image} alt={product.alt} decoding="async" />
        <span className="product-label">
          <span><span className="product-name" dir="auto">{product.name}</span><span>{shop.price(product.price)}</span></span>
          <span className="product-chevron" aria-hidden="true">›</span>
        </span>
      </button>
      <div className="product-tools">
        <span className="season-tag">{product.season}</span>
        <button type="button" className="heart" aria-pressed={saved}
          aria-label={`${saved ? shop.unsave : shop.save} ${product.name}`} onClick={() => onToggle(product.id)}>
          <Heart saved={saved} />
        </button>
      </div>
    </article>
  );
}

export default function Collection({ filter, onClear, onBrands, onProduct, saved, onToggle }) {
  const section = useEntrance();
  const products = collection.products.filter(product => !filter || product.brand === filter || product.categories.includes(filter));
  return (
    <section className="collection" id="collection" aria-labelledby="collection-title">
      <header className="collection-heading" ref={section}>
        <p className="eyebrow">{filter || collection.eyebrow}</p>
        <h2 className="display-title" id="collection-title" tabIndex="-1"><HeadingLines lines={collection.heading} accentWords={collection.accentWords} /></h2>
        {filter
          ? <button className="text-button eyebrow" type="button" onClick={onClear}>{collection.reset} ×</button>
          : <button className="text-button eyebrow" type="button" onClick={onBrands}>{collection.brands}</button>}
      </header>
      <div className="products-grid" key={filter}>
        {products.map((product, index) => <ProductCard key={product.id} product={product} index={index}
          saved={saved.includes(product.id)} onToggle={onToggle} onOpen={onProduct} />)}
      </div>
      <div className="brands-action">
        <button type="button" onClick={onBrands} aria-label={collection.button}>
          <span>{collection.button}</span><span aria-hidden="true">↗</span>
        </button>
      </div>
    </section>
  );
}
