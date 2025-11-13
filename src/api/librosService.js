import api from './cliente';

export async function getLibros() {
    const response = await api.get('/libros');
    return response;
}

export async function getLibro(id) {
    const response = await api.get(`/libros/${id}`);
    return response;
}

export async function createLibro(libro) {
    const response = await api.post('/libros', libro);
    return response;
}

export async function deleteLibro(id) {
    await api.delete(`/libros/${id}`);
}

export async function updateLibro(id, libro) {
    const response = await api.put(`/libros/${id}`, libro);
    return response;
}

// Opcional: búsqueda por título
export async function searchLibros(q) {
    const response = await api.get(`/libros/search`, { params: { q } });
    return response;
}
