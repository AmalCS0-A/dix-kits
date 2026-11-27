import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { closeAuth } from '../store/actions';
import { loginUser, registerUser } from '../store/thunks';
import { selectAuthModal } from '../store/selectors';
import Modal from './Modal';

function AuthForm({ notice }) {
  const dispatch = useDispatch();
  const [mode, setMode] = useState('login'); // 'login' or 'register'
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const isRegister = mode === 'register';

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault(); // do not reload the page
    setLoading(true);
    setError('');
    try {
      if (isRegister) await dispatch(registerUser(form));
      else await dispatch(loginUser({ email: form.email, password: form.password }));
      dispatch(closeAuth());
    } catch (err) {
      setError(err.message); // 400, 401, 409, 429 or network error
      setLoading(false);
    }
  };

  return (
    <Modal title={isRegister ? 'Create account' : 'Log in'} onClose={() => dispatch(closeAuth())}>
      <form className="form" onSubmit={submit}>
        {notice && <p className="form-notice" role="status">{notice}</p>}
        {isRegister && (
          <label>
            Name
            <input name="name" value={form.name} onChange={change} required autoComplete="name" />
          </label>
        )}
        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={change} required autoComplete="email" />
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={change}
            required
            minLength={isRegister ? 6 : undefined}
            autoComplete={isRegister ? 'new-password' : 'current-password'}
          />
        </label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="btn btn-solid" disabled={loading}>
          {loading ? 'Please wait...' : isRegister ? 'Register' : 'Log in'}
        </button>
        <button
          type="button"
          className="btn-link"
          onClick={() => {
            setMode(isRegister ? 'login' : 'register');
            setError('');
          }}
        >
          {isRegister ? 'I already have an account' : 'Create a new account'}
        </button>
      </form>
    </Modal>
  );
}

export default function AuthModal() {
  const { open, notice } = useSelector(selectAuthModal);
  return open ? <AuthForm notice={notice} /> : null;
}
