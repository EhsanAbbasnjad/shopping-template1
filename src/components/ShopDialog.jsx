import { useLayoutEffect, useRef, useState } from 'react';
import { collection, shop } from '../data/content';
import '../styles/dialog.css';

const profileKey = 'vexo.profile.name';

function ProductDetail({ product, onAdd }) {
  const sizes = product.sizes || collection.sizes;
  const [size, setSize] = useState(sizes[0] || '');

  return (
    <div className="shop-product">
      <img className="shop-product-image" src={product.image} alt={product.alt} />
      <div className="shop-product-detail">
        <p className="shop-kicker">{product.brand} / {product.season}</p>
        <h2 id="shop-dialog-title" tabIndex="-1" dir="auto">{product.name}</h2>
        <p className="shop-price">{shop.price(product.price)}</p>
        <form onSubmit={event => {
          event.preventDefault();
          onAdd(product.id, size);
        }}>
          {sizes.length > 0 && (
            <fieldset className="shop-sizes">
              <legend>{shop.sizes}</legend>
              <div>
                {sizes.map(option => (
                  <label key={option}>
                    <input type="radio" name="size" value={option} checked={size === option}
                      onChange={() => setSize(option)} />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}
          <button type="submit" className="shop-primary">{shop.add}<span aria-hidden="true">↗</span></button>
        </form>
      </div>
    </div>
  );
}

function Bag({ bag, products, onAdjust, onBrowse }) {
  const lines = bag.map(item => ({
    ...item, product: products.find(product => product.id === item.productId),
  })).filter(item => item.product && item.quantity > 0);
  const subtotal = lines.reduce((amount, item) => amount + item.quantity * item.product.price, 0);

  return (
    <div className="shop-content">
      <h2 id="shop-dialog-title" tabIndex="-1" dir="auto">{shop.yourBag}</h2>
      {lines.length > 0 ? (
        <>
          <ul className="bag-items">
            {lines.map(({ productId, product, size, quantity }) => (
              <li key={JSON.stringify([productId, size])}>
                <img src={product.image} alt="" />
                <div className="bag-item-detail">
                  <h3 dir="auto">{product.name}</h3>
                  <span className="bag-item-meta">{product.brand}{size && ` / ${size}`}</span>
                  <div className="bag-quantity" role="group" aria-label={`Quantity for ${product.name}, ${size}`}>
                    <button type="button" aria-label={`Decrease quantity of ${product.name}, ${size}`}
                      onClick={() => onAdjust(productId, size, -1)}>−</button>
                    <span aria-live="polite">{quantity}</span>
                    <button type="button" aria-label={`Increase quantity of ${product.name}, ${size}`}
                      onClick={() => onAdjust(productId, size, 1)}>+</button>
                  </div>
                </div>
                <span className="bag-line-price">{shop.price(product.price * quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="bag-total" aria-live="polite"><span>{shop.total}</span><strong>{shop.price(subtotal)}</strong></div>
        </>
      ) : <p className="shop-copy">{shop.emptyBag}</p>}
      <button className="shop-primary" type="button" onClick={onBrowse}>{shop.browse}<span aria-hidden="true">↗</span></button>
    </div>
  );
}

function Profile() {
  const [saved, setSaved] = useState(() => {
    try { return window.localStorage.getItem(profileKey) || ''; } catch { return ''; }
  });
  const [name, setName] = useState(saved);
  const [message, setMessage] = useState('');

  function storeName(next) {
    try {
      if (next) window.localStorage.setItem(profileKey, next);
      else window.localStorage.removeItem(profileKey);
      setName(next);
      setSaved(next);
      setMessage(next ? 'Profile saved on this device.' : 'Profile removed.');
    } catch {
      setMessage('Your browser could not save this change on this device.');
    }
  }

  return (
    <form className="shop-content shop-profile" onSubmit={event => {
      event.preventDefault();
      if (name.trim()) storeName(name.trim());
    }}>
      <p className="shop-kicker">Local demo</p>
      <h2 id="shop-dialog-title" tabIndex="-1" dir="auto">{shop.accountTitle}</h2>
      <p className="shop-copy">{shop.accountNote}</p>
      <label htmlFor="shop-profile-name">{shop.nameLabel}</label>
      <input id="shop-profile-name" name="name" type="text" autoComplete="name" dir="auto"
        maxLength={100} value={name} onChange={event => { setName(event.target.value); setMessage(''); }} required />
      <button type="submit" className="shop-primary" disabled={!name.trim()}>{shop.saveProfile}<span aria-hidden="true">↗</span></button>
      {saved && <button type="button" className="shop-text-button" onClick={() => storeName('')}>{shop.removeProfile}</button>}
      <p role="status" className="shop-status">{message}</p>
    </form>
  );
}

function BrandPicker({ products, onSelectBrand, onBrowse }) {
  const brands = [...new Set(products.map(product => product.brand).filter(Boolean))];
  return (
    <div className="shop-content">
      <h2 id="shop-dialog-title" tabIndex="-1" dir="auto">{shop.brandTitle}</h2>
      <ul className="shop-brands">
        <li><button type="button" onClick={onBrowse}>{shop.allBrands}<span aria-hidden="true">↗</span></button></li>
        {brands.map(brand => <li key={brand}><button type="button" onClick={() => onSelectBrand(brand)}>
          <span dir="auto">{brand}</span><span aria-hidden="true">↗</span>
        </button></li>)}
      </ul>
    </div>
  );
}

export default function ShopDialog({ panel, onClose, onSelectBrand, onBrowse, onAdd, onAdjust, bag = [], products = collection.products }) {
  const dialogRef = useRef(null);
  const pointerOnBackdrop = useRef(false);
  const isOpen = Boolean(panel);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen) return;
    const opener = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      if (opener?.isConnected && typeof opener.focus === 'function') opener.focus({ preventScroll: true });
    };
  }, [isOpen]);

  useLayoutEffect(() => {
    if (!isOpen) return;
    const dialog = dialogRef.current;
    dialog.scrollTop = 0;
    dialog.querySelector('#shop-dialog-title')?.focus({ preventScroll: true });
  }, [isOpen, panel?.type, panel?.product?.id]);

  return (
    <dialog ref={dialogRef} className="shop-dialog" data-panel={panel?.type} aria-labelledby="shop-dialog-title"
      onCancel={event => { event.preventDefault(); onClose(); }}
      onPointerDown={event => { pointerOnBackdrop.current = event.target === event.currentTarget; }}
      onClick={event => {
        if (event.target === event.currentTarget && pointerOnBackdrop.current) onClose();
      }}>
      {panel && <div className="shop-surface">
        <button type="button" className="shop-close" aria-label={shop.close} onClick={onClose}>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="m3 3 10 10M13 3 3 13" />
          </svg>
        </button>
        {panel.type === 'product' && <ProductDetail key={panel.product.id} product={panel.product} onAdd={onAdd} />}
        {panel.type === 'bag' && <Bag bag={bag} products={products} onAdjust={onAdjust} onBrowse={onBrowse} />}
        {panel.type === 'account' && <Profile />}
        {panel.type === 'brands' && <BrandPicker products={products} onSelectBrand={onSelectBrand} onBrowse={onBrowse} />}
      </div>}
    </dialog>
  );
}
