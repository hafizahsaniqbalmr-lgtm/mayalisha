import React, { useMemo, useState } from 'react';
import './editorial-column-showcase.css';

export default function EditorialColumnShowcase({ products = [], onOpenProduct }) {
  const items = useMemo(() => products.filter(p => p && p.image).slice(0, 4), [products]);
  const [activeId, setActiveId] = useState(null);
  if (!items.length) return null;
  return <section className="mayalisha-editorial-showcase" aria-label="Explore MAYALISHA collections">
    <div className="mec-heading"><span>THE MAYALISHA EDIT</span><h2>Stories in <em>style.</em></h2><p>Discover the pieces made to feel like you.</p></div>
    <div className={'mec-columns ' + (activeId ? 'has-active' : '')}>
      {items.map((product, index) => {
        const active = activeId === product.id;
        const label = (product.category || product.type || 'COLLECTION').toString();
        const description = product.description || product.shortDescription || 'A thoughtfully selected MAYALISHA favourite. Explore the details and make it yours.';
        return <article key={product.id} className={'mec-column ' + (active ? 'is-active' : '')}>
          <button type="button" className="mec-photo-button" onClick={() => setActiveId(active ? null : product.id)} aria-expanded={active} aria-label={'Explore ' + product.name}>
            <img src={product.image} alt={product.name} loading="lazy" onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = '/product-placeholder.svg'; }}/>
            <span className="mec-shade"/><span className="mec-index">0{index + 1}</span>
            <span className="mec-label"><small>{label}</small><b>{product.name}</b></span><span className="mec-open">{active ? '−' : '+'}</span>
          </button>
          <div className="mec-details" aria-hidden={!active}><p>{description}</p><strong>{'PKR ' + Number(product.price || 0).toLocaleString('en-PK')}</strong><button type="button" onClick={() => onOpenProduct?.(product)}>DISCOVER PIECE <span>↗</span></button></div>
        </article>;
      })}
    </div>
    <div className="mec-footnote"><span>✦</span> A CURATED VIEW OF THE COLLECTION <span>✦</span></div>
  </section>;
}