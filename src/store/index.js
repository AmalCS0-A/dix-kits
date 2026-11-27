import { configureStore } from '@reduxjs/toolkit';
import { rootReducer } from './reducers';

const STORAGE_KEY = 'dix-maillots-v3';

// Restore the cart, favorites and login saved by a previous visit.
function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return undefined;
    const { cart, favorites, auth } = JSON.parse(raw);
    return {
      auth: auth?.token ? auth : { token: null, user: null },
      cart: Array.isArray(cart) ? cart : [],
      favorites: Array.isArray(favorites) ? favorites : [],
    };
  } catch {
    return undefined;
  }
}

export const store = configureStore({
  reducer: rootReducer,
  preloadedState: loadSaved(),
});

// Persist on every change.
store.subscribe(() => {
  try {
    const { cart, favorites, auth } = store.getState();
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ cart, favorites, auth }));
  } catch {
    /* storage may be unavailable, the app still works */
  }
});
