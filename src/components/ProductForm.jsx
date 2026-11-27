import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { saveProduct } from '../store/thunks';
import { LEAGUES } from '../data/catalog';
import Modal from './Modal';

const API_CATEGORIES = ['Clubs', 'National teams', 'Retro']; // same list as the backend

// Used both to add a product (product is empty) and to edit one.
export default function ProductForm({ product, onClose, onSaved }) {
  const dispatch = useDispatch();
  const [form, setForm] = useState({
    name: product.fullName ?? '',
    description: product.description ?? '',
    price: product.price ?? '',
    oldPrice: product.oldPrice ?? '',
    stock: product.stock ?? '',
    category: product.category ?? 'Clubs',
    kit: product.kit === 'Away' ? 'Away' : 'Home',
    season: product.season ?? '26/27',
    league: product.league ?? 'Algeria',
    country: product.country ?? '',
    imageUrl: product.imageUrl ?? '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const field = (name) => ({
    name,
    value: form[name],
    onChange: (e) => setForm({ ...form, [name]: e.target.value }),
  });

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    const values = {
      ...form,
      kit: form.category === 'Retro' ? 'Retro' : form.kit,
      price: Number(form.price),
      stock: Number(form.stock),
      oldPrice: form.oldPrice === '' ? null : Number(form.oldPrice),
    };
    try {
      await dispatch(saveProduct(product.id, values)); // POST if no id, PUT if id
      onSaved(`"${values.name}" was ${product.id ? 'updated' : 'added'}.`);
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  return (
    <Modal title={product.id ? 'Edit product' : 'Add product'} onClose={onClose}>
      <form className="form" onSubmit={submit}>
        <label>Name<input {...field('name')} required maxLength={100} /></label>
        <label>Description<textarea {...field('description')} required rows={3} /></label>
        <div className="form-row">
          <label>Price (DA)<input {...field('price')} type="number" min="0" required /></label>
          <label>Old price (optional)<input {...field('oldPrice')} type="number" min="0" /></label>
          <label>Stock<input {...field('stock')} type="number" min="0" step="1" required /></label>
        </div>
        <div className="form-row">
          <label>
            Category
            <select {...field('category')}>
              {API_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
          {form.category !== 'Retro' && (
            <label>
              Kit
              <select {...field('kit')}><option>Home</option><option>Away</option></select>
            </label>
          )}
          <label>
            League
            <select {...field('league')}>
              {LEAGUES.map((l) => <option key={l}>{l}</option>)}
            </select>
          </label>
        </div>
        <div className="form-row">
          <label>Season<input {...field('season')} /></label>
          <label>Country<input {...field('country')} /></label>
        </div>
        <label>Image path or URL<input {...field('imageUrl')} required placeholder="/kits/algeria-home.png" /></label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="btn btn-solid" disabled={saving}>
          {saving ? 'Saving...' : product.id ? 'Save changes' : 'Add product'}
        </button>
      </form>
    </Modal>
  );
}
