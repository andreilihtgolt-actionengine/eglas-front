import { useEffect, useState } from 'react';
import { useAuth } from '../context/useAuth';
import { fetchProducts } from '../api/products';
import type { Product } from '../types/product';

export function ProductsViewer() {
  const { token } = useAuth();
  const [products, setProducts] = useState<Product[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;
    fetchProducts(token)
      .then((loaded) => {
        setError(null);
        setProducts(loaded);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'Не удалось загрузить товары');
        setProducts([]);
      });
  }, [token]);

  if (!token) {
    return <p>Нет доступа.</p>;
  }

  if (products === null) {
    return <p className="status">Загрузка товаров...</p>;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  if (products.length === 0) {
    return <p>Список позиций пуст.</p>;
  }

  return (
    <div className="products">
      <h2>Позиции</h2>
      <div className="products-list">
        {products.map((p) => (
          <div key={p.id} className="product-row">
            {p.imageUrl ? (
              <div className="product-image-wrap">
                <img
                  src={p.imageUrl}
                  alt={p.title}
                  className="product-image"
                  loading="lazy"
                />
              </div>
            ) : null}
            <div className="product-main">
              <div className="product-title">{p.title}</div>
              {p.description ? <div className="product-desc">{p.description}</div> : null}
            </div>
            <div className="product-price">{p.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

