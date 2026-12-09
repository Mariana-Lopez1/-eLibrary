import { useCallback, useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import * as authService from '../services/authService';

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  // si hay token guardado, esperamos a validarlo antes de decidir
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem('token')));

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    setUsuario(null);
  }, []);

  // al recargar la página recupera la sesión con el token guardado
  useEffect(() => {
    if (!localStorage.getItem('token')) return;
    authService
      .getMe()
      .then(setUsuario)
      .catch(logout)
      .finally(() => setLoading(false));
  }, [logout]);

  // si la API responde 401 con un token, se cierra la sesión
  useEffect(() => {
    window.addEventListener('auth:expired', logout);
    return () => window.removeEventListener('auth:expired', logout);
  }, [logout]);

  const login = async (correo, password) => {
    const { token, usuario: u } = await authService.login(correo, password);
    localStorage.setItem('token', token);
    setUsuario(u);
  };

  const register = async (datos) => {
    await authService.register(datos);
    await login(datos.correo, datos.password); // entra directo tras registrarse
  };

  return (
    <AuthContext.Provider value={{ usuario, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}