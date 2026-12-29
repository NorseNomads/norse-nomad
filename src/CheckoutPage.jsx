import React, { useMemo } from 'react';
import printedProducts from './printed-products.json';

function parseProducts(productsParam) {
  if (!productsParam) return [];
  return productsParam.split(',').map(item => {
    const [id, qty] = item.split(':');
    const quantity = Math.max(1, parseInt(qty, 10) || 1);
    const product = printedProducts.find(p => p.id === id || p.legacyIds?.includes(id));
    return product ? { ...product, quantity } : { id, title: `Product ${id}`, href: null, quantity };
  }).filter(Boolean);
}

export default function CheckoutPage() {
  const params = new URLSearchParams(location.search);
  const productsParam = params.get('products') || '';
  const coupon = params.get('coupon') || '';

  const items = useMemo(() => parseProducts(productsParam), [productsParam]);

  return (
    <div style={{ maxWidth: 720, margin: '40px auto', padding: '0 20px', color: '#f1eee5', fontFamily: 'system-ui, sans-serif' }}>
      <h1 style={{ fontFamily: 'Bebas Neue, Impact, sans-serif', fontSize: 42, margin: '0 0 8px' }}>Your Cart</h1>
      <p style={{ opacity: 0.8, marginTop: 0 }}>Review your items and open the product’s storefront to choose variants, set the quantity, and complete your purchase.</p>

      {coupon && (
        <div style={{ background: '#112737', padding: '12px 16px', borderRadius: 6, margin: '16px 0' }}>
          Coupon code: <strong>{coupon}</strong> (enter at the product’s checkout if supported and valid)
        </div>
      )}

      {items.length === 0 ? (
        <p>No products selected. Add items from the Meta shop or your website shop.</p>
      ) : (
        <div>
          {items.map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'center', padding: '16px 0', borderBottom: '1px solid #2a3a40' }}>
              {item.cover && <img src={item.cover} alt="" style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 4 }} />}
              <div style={{ flex: 1 }}>
                <strong>{item.title}</strong>
                <div style={{ opacity: 0.7, fontSize: 14 }}>Qty: {item.quantity}</div>
              </div>
              {item.href ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer" style={{ background: '#c3d9e9', color: '#102536', padding: '10px 16px', textDecoration: 'none', fontWeight: 700, borderRadius: 4 }}>
                  View on {item.provider} →
                </a>
              ) : (
                <a href="/shop" style={{color:"#c3d9e9"}}>Browse current products →</a>
              )}
            </div>
          ))}
          <p style={{ marginTop: 24, fontSize: 14, opacity: 0.7 }}>
            Each item opens on its listed storefront. Confirm product options, quantity, any coupon, and total before paying.
          </p>
        </div>
      )}

      <p style={{ marginTop: 40 }}>
        <a href="/shop" style={{ color: '#c3d9e9' }}>← Back to Shop</a>
      </p>
    </div>
  );
}
