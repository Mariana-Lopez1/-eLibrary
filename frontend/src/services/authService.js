import { apiClient } from './apiClient';

export async function login(correo, password) {
  const res = await apiClient('/auth/login', { method: 'POST', body: { correo, password } });
  return res.data; // { token, usuario }
}

export async function register(datos) {
  const res = await apiClient('/auth/register', { method: 'POST', body: datos });
  return res.data;
}

export async function getMe() {
  const res = await apiClient('/auth/me');
  return res.data;
}