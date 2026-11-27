import { combineReducers } from '@reduxjs/toolkit';
import * as T from './actionTypes';

// A reducer is a pure function: (state, action) => newState.
// It never mutates the previous state, it returns a fresh copy.

// cart: array of { key, productId, size, qty }
export function cartReducer(state = [], action) {
  switch (action.type) {
    case T.ADD_TO_CART: {
      const { productId, size } = action.payload;
      const key = `${productId}-${size}`;
      const existing = state.find((line) => line.key === key);
      if (existing) {
        return state.map((line) =>
          line.key === key ? { ...line, qty: line.qty + 1 } : line
        );
      }
      return [...state, { key, productId, size, qty: 1 }];
    }
    case T.INCREMENT_ITEM:
      return state.map((line) =>
        line.key === action.payload ? { ...line, qty: Math.min(line.qty + 1, 9) } : line
      );
    case T.DECREMENT_ITEM:
      return state
        .map((line) =>
          line.key === action.payload ? { ...line, qty: line.qty - 1 } : line
        )
        .filter((line) => line.qty > 0);
    case T.REMOVE_FROM_CART:
      return state.filter((line) => line.key !== action.payload);
    case T.CLEAR_CART:
      return [];
    // forget lines whose product no longer exists in the database
    case T.PRODUCTS_SUCCESS: {
      const ids = new Set(action.payload.map((p) => p.id));
      return state.filter((line) => ids.has(line.productId));
    }
    case T.PRODUCT_DELETED:
      return state.filter((line) => line.productId !== action.payload);
    default:
      return state;
  }
}

// favorites: array of product ids
export function favoritesReducer(state = [], action) {
  if (action.type === T.TOGGLE_FAVORITE) {
    return state.includes(action.payload)
      ? state.filter((id) => id !== action.payload)
      : [...state, action.payload];
  }
  if (action.type === T.PRODUCTS_SUCCESS) {
    const ids = new Set(action.payload.map((p) => p.id));
    return state.filter((id) => ids.has(id));
  }
  if (action.type === T.PRODUCT_DELETED) {
    return state.filter((id) => id !== action.payload);
  }
  return state;
}

const initialFilters = { query: '', category: 'All', league: 'All', sort: 'featured' };

export function filtersReducer(state = initialFilters, action) {
  switch (action.type) {
    case T.SET_QUERY:
      return { ...state, query: action.payload };
    case T.SET_CATEGORY:
      return { ...state, category: action.payload };
    case T.SET_LEAGUE:
      return { ...state, league: action.payload };
    case T.SET_SORT:
      return { ...state, sort: action.payload };
    default:
      return state;
  }
}

export function uiReducer(state = { cartOpen: false, auth: { open: false, notice: '' } }, action) {
  if (action.type === T.SET_AUTH_MODAL) {
    return { ...state, auth: action.payload };
  }
  if (action.type === T.SET_CART_OPEN) {
    return { ...state, cartOpen: action.payload };
  }
  return state;
}

// status: 'idle' | 'loading' | 'ready' | 'error'
export function productsReducer(state = { items: [], status: 'idle', error: '' }, action) {
  switch (action.type) {
    case T.PRODUCTS_REQUEST:
      return { ...state, status: 'loading', error: '' };
    case T.PRODUCTS_SUCCESS:
      return { items: action.payload, status: 'ready', error: '' };
    case T.PRODUCTS_FAILURE:
      return { ...state, status: 'error', error: action.payload };
    case T.PRODUCT_CREATED:
      return { ...state, items: [...state.items, action.payload] };
    case T.PRODUCT_UPDATED:
      return {
        ...state,
        items: state.items.map((p) => (p.id === action.payload.id ? action.payload : p)),
      };
    case T.PRODUCT_DELETED:
      return { ...state, items: state.items.filter((p) => p.id !== action.payload) };
    default:
      return state;
  }
}

export function authReducer(state = { token: null, user: null }, action) {
  switch (action.type) {
    case T.LOGIN_SUCCESS:
      return { token: action.payload.token, user: action.payload.user };
    case T.LOGOUT:
      return { token: null, user: null };
    default:
      return state;
  }
}

export const rootReducer = combineReducers({
  cart: cartReducer,
  favorites: favoritesReducer,
  filters: filtersReducer,
  ui: uiReducer,
  products: productsReducer,
  auth: authReducer,
});
