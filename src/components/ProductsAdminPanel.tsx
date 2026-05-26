import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { useAuth } from '../context/useAuth';
import {
  createProduct,
  fetchProducts,
  updateProduct,
  type CreateProductPayload,
  type UpdateProductPayload,
} from '../api/products';
import type { Product } from '../types/product';

type ProductDraft = Omit<CreateProductPayload, 'description'> & {
  description?: string;
  imageUrl?: string;
};

function normalizeDraft(draft: ProductDraft): CreateProductPayload {
  const title = draft.title.trim();
  const price = draft.price.trim();

  const description = draft.description?.trim();
  const imageUrl = draft.imageUrl?.trim();

  return {
    title,
    price,
    ...(description ? { description } : {}),
    ...(imageUrl ? { imageUrl } : {}),
  };
}

export function ProductsAdminPanel() {
  const { token } = useAuth();

  const [products, setProducts] = useState<Product[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const isEditing = editingId !== null;

  const draft = useMemo<ProductDraft>(
    () => ({
      title,
      description: description || undefined,
      price,
      imageUrl: imageUrl || undefined,
    }),
    [title, description, price, imageUrl],
  );

  const reload = useCallback(async () => {
    if (!token) return;
    try {
      const loaded = await fetchProducts(token);
      setError(null);
      setProducts(loaded);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось загрузить товары');
      setProducts([]);
    }
  }, [token]);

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

  function resetForm() {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setPrice('');
    setImageUrl('');
  }

  function startEdit(product: Product) {
    setEditingId(product.id);
    setTitle(product.title);
    setDescription(product.description ?? '');
    setPrice(product.price);
    setImageUrl(product.imageUrl ?? '');
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!token) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const normalized = normalizeDraft(draft);

      if (isEditing && editingId) {
        const payload: UpdateProductPayload = {
          title: normalized.title,
          price: normalized.price,
          description: description.trim(),
          imageUrl: imageUrl.trim(),
        };
        await updateProduct(token, editingId, payload);
      } else {
        await createProduct(token, normalized);
      }

      await reload();
      resetForm();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось сохранить товар');
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!token) {
    return <p>Нет доступа.</p>;
  }

  if (products === null) {
    return <p className="status">Загрузка товаров...</p>;
  }

  return (
    <div className="products-admin">
      <h2>{isEditing ? 'Редактирование позиции' : 'Создание позиции'}</h2>

      <form className="product-form" onSubmit={handleSubmit}>
        <div className="product-form-grid">
          <label>
            Название
            <input value={title} onChange={(e) => setTitle(e.target.value)} required minLength={2} />
          </label>

          <label>
            Цена
            <input value={price} onChange={(e) => setPrice(e.target.value)} required />
          </label>

          <label className="span-2">
            Описание
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
          </label>

          <label className="span-2">
            Image URL
            <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="https://..." />
          </label>
        </div>

        <div className="product-form-actions">
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Сохранение...' : isEditing ? 'Сохранить' : 'Создать'}
          </button>

          {isEditing ? (
            <button type="button" onClick={resetForm} disabled={isSubmitting}>
              Отмена
            </button>
          ) : null}
        </div>
      </form>

      <h2>Список позиций</h2>

      {error ? <p className="error">{error}</p> : null}

      {products.length === 0 ? <p>Список пуст.</p> : null}

      {products.length > 0 ? (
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
              <div className="product-actions">
                <div className="product-price">{p.price}</div>
                <button type="button" onClick={() => startEdit(p)} disabled={isSubmitting}>
                  Редактировать
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

