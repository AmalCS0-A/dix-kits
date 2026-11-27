import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { removeProduct } from '../store/thunks';

// Edit / Delete buttons shown on a card to logged-in users.
export default function AdminActions({ product, onEdit }) {
  const dispatch = useDispatch();
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

  const remove = async () => {
    if (!window.confirm(`Delete "${product.name}" from the database?`)) return;
    setDeleting(true);
    setError('');
    try {
      await dispatch(removeProduct(product.id)); // on success the card disappears
    } catch (err) {
      setError(err.message);
      setDeleting(false);
    }
  };

  return (
    <div className="admin">
      <p className="card-meta">Stock: {product.stock}</p>
      <div className="admin-buttons">
        <button type="button" className="close" onClick={() => onEdit(product)}>Edit</button>
        <button type="button" className="close danger" onClick={remove} disabled={deleting}>
          {deleting ? 'Deleting...' : 'Delete'}
        </button>
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
    </div>
  );
}
