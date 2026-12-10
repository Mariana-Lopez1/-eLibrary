import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as usuariosService from '../services/usuariosService';

export default function Usuarios() {
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [resultado, setResultado] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [aviso, setAviso] = useState('');

    const cargar = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            setResultado(await usuariosService.listar({ search, page, limit: 10 }));
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [search, page]);

    useEffect(() => {
        cargar();
    }, [cargar]);

    const eliminar = async (u) => {
        if (!window.confirm(`¿Eliminar a ${u.nombre}?`)) return;
        setAviso('');
        setError('');
        try {
            await usuariosService.eliminar(u._id);
            setAviso('Usuario eliminado');
            cargar();
        } catch (err) {
            setError(err.message); // 409 si tiene préstamos
        }
    };

    const usuarios = resultado?.data || [];

    return (
        <main className="page">
            <div className="toolbar">
                <div>
                    <h1>Usuarios</h1>
                    <p className="muted">
                        Usuarios registrados {resultado?.total ?? usuarios.length} usuarios
                    </p>
                </div>
                <div className="toolbar-actions">
                    <input
                        type="search"
                        placeholder="Buscar por nombre o correo"
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setPage(1);
                        }}
                    />
                    <Link className="btn" to="/usuarios/nuevo">Nuevo usuario</Link>
                </div>
            </div>

            {aviso && <p className="form-ok">{aviso}</p>}
            {error && <p className="form-error" role="alert">{error}</p>}
            {loading && <p>Cargando usuarios...</p>}
            {!loading && !error && usuarios.length === 0 && <p>No se encontraron usuarios.</p>}

            {
                !loading && usuarios.length > 0 && (
                    <>
                        <div className="table-wrap">
                            <table className="table">
                                <thead>
                                    <tr><th>Nombre</th><th>Correo</th><th>Acciones</th></tr>
                                </thead>
                                <tbody>
                                    {usuarios.map((u) => (
                                        <tr key={u._id}>
                                            <td>{u.nombre}</td>
                                            <td>{u.correo}</td>
                                            <td className="row-actions">
                                                <Link to={`/usuarios/${u._id}/editar`}>Editar</Link>
                                                <button className="danger" onClick={() => eliminar(u)}>Eliminar</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="pagination">
                            <button disabled={page <= 1} onClick={() => setPage(page - 1)}>Anterior</button>
                            <span>Página {resultado.page} de {resultado.totalPages || 1}</span>
                            <button disabled={page >= resultado.totalPages} onClick={() => setPage(page + 1)}>
                                Siguiente
                            </button>
                        </div>
                    </>
                )
            }
        </main >
    );
}