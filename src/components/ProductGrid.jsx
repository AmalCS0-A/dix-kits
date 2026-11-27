import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setCategory, setLeague, setQuery } from '../store/actions';
import {
  selectFilters,
  selectVisibleProducts,
  selectProductsStatus,
  selectProductsError,
  selectIsLoggedIn,
} from '../store/selectors';
import { fetchProducts } from '../store/thunks';
import ProductForm from './ProductForm';
import Filters from './Filters';
import ProductCard from './ProductCard';

const PAGE = 12;

export default function ProductGrid() {
  const dispatch = useDispatch();
  const visible = useSelector(selectVisibleProducts);
  const filters = useSelector(selectFilters);
  const status = useSelector(selectProductsStatus);
  const loadError = useSelector(selectProductsError);
  const loggedIn = useSelector(selectIsLoggedIn);
  const [editing, setEditing] = useState(null); // null: form closed, {}: new, product: edit
  const [message, setMessage] = useState('');
  const [shown, setShown] = useState(PAGE); // local state: how many cards are displayed

  // Back to the first page whenever the filters change.
  useEffect(() => setShown(PAGE), [filters.category, filters.league, filters.query, filters.sort]);

  const reset = () => {
    dispatch(setCategory('All'));
    dispatch(setLeague('All'));
    dispatch(setQuery(''));
  };

  const list = visible.slice(0, shown);
  const left = visible.length - list.length;

  return (
    <section id="collection" className="collection">
      <div className="section-head">
        <p className="label">01 / The kit room</p>
        <h2>
          Pick your side.
        </h2>
      </div>

      {loggedIn && (
        <div className="admin-bar">
          <button className="close" onClick={() => { setMessage(''); setEditing({}); }}>
            Add product
          </button>
          {message && <p role="status">{message}</p>}
        </div>
      )}

      <Filters count={visible.length} />

      {status === 'idle' || status === 'loading' ? (
        <div className="empty" role="status">
          <span className="spinner" aria-hidden="true" />
          <p>Loading the kits...</p>
        </div>
      ) : status === 'error' ? (
        <div className="empty" role="alert">
          <p>{loadError}</p>
          <button className="btn btn-line" onClick={() => dispatch(fetchProducts())}>Try again</button>
        </div>
      ) : visible.length === 0 ? (
        <div className="empty">
          <p className="empty-big">0–0</p>
          <p>No kit matches that. Try another team or league.</p>
          <button className="btn btn-line" onClick={reset}>Clear filters</button>
        </div>
      ) : (
        <>
          <div className="grid">
            {list.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} onEdit={setEditing} />
            ))}
          </div>
          {left > 0 && (
            <div className="more">
              <button className="btn btn-line" onClick={() => setShown((n) => n + PAGE)}>
                Show {Math.min(PAGE, left)} more · {left} left
              </button>
            </div>
          )}
        </>
      )}

      {editing && loggedIn && (
        <ProductForm
          product={editing}
          onClose={() => setEditing(null)}
          onSaved={(text) => { setEditing(null); setMessage(text); }}
        />
      )}
    </section>
  );
}
