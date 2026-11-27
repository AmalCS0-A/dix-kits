// Thunks: functions that call the API, then dispatch normal actions with the result.
// (configureStore already includes the thunk middleware.)
import { api } from '../api/client';
import { toShirt } from '../data/toShirt';
import * as T from './actionTypes';
import { logout, openAuth } from './actions';

export const fetchProducts = () => async (dispatch, getState) => {
  if (getState().products.status === 'loading') return; // already on its way
  dispatch({ type: T.PRODUCTS_REQUEST });
  try {
    const data = await api.getProducts();
    if (!Array.isArray(data)) throw new Error('The server sent an invalid product list.');
    dispatch({ type: T.PRODUCTS_SUCCESS, payload: data.map(toShirt) });
  } catch (err) {
    dispatch({ type: T.PRODUCTS_FAILURE, payload: err.message });
  }
};

export const loginUser = (credentials) => async (dispatch) => {
  const { token, user } = await api.login(credentials);
  dispatch({ type: T.LOGIN_SUCCESS, payload: { token, user } });
};

export const registerUser = (form) => async (dispatch) => {
  await api.register(form);
  // the register route returns no token, so we log in right after
  await dispatch(loginUser({ email: form.email, password: form.password }));
};

// Shared by create / update / delete: if the token is refused (401), log out.
const withAuth = (call) => async (dispatch, getState) => {
  try {
    return await call(getState().auth.token, dispatch);
  } catch (err) {
    if (err.status === 401) {
      dispatch(logout());
      dispatch(openAuth('Your session has expired. Please log in again.'));
    }
    throw err; // the component shows the message
  }
};

export const saveProduct = (id, values) =>
  withAuth(async (token, dispatch) => {
    const saved = id
      ? await api.updateProduct(id, values, token)
      : await api.createProduct(values, token);
    dispatch({ type: id ? T.PRODUCT_UPDATED : T.PRODUCT_CREATED, payload: toShirt(saved) });
  });

export const removeProduct = (id) =>
  withAuth(async (token, dispatch) => {
    await api.deleteProduct(id, token);
    dispatch({ type: T.PRODUCT_DELETED, payload: id });
  });
