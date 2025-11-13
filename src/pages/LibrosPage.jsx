// src/pages/LibrosPage.jsx
import { useEffect, useState } from 'react';
import { Alert, Button, Form, Spinner, Table, Row, Col } from 'react-bootstrap';
import { useCart } from '../context/CartContext';
import {
    getLibros,
    createLibro,
    deleteLibro
} from '../api/librosService';

const initialForm = {
    titulo: '',
    autor: '',
    anioPublicacion: '',
    genero: '',
    stock: '',
    precio: ''
};

export default function LibrosPage() {
    const { addToCart } = useCart();

    const [libros, setLibros] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [form, setForm] = useState(initialForm);

    async function loadLibros() {
        try {
        setLoading(true);
        setError('');
        const data = await getLibros();
        setLibros(data);
        } catch (e) {
        console.error(e);
        setError('Error al cargar los libros');
        } finally {
        setLoading(false);
        }
    }

    useEffect(() => {
        loadLibros();
    }, []);

    function handleChange(e) {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        try {
        setLoading(true);
        setError('');

        const payload = {
            titulo: form.titulo.trim(),
            autor: form.autor.trim(),
            anioPublicacion: form.anioPublicacion ? Number(form.anioPublicacion) : null,
            genero: form.genero.trim() || null,
            stock: form.stock ? Number(form.stock) : 0,
            precio: form.precio ? Number(form.precio) : 0
        };

        const nuevo = await createLibro(payload);
        setLibros((prev) => [...prev, nuevo]);
        setForm(initialForm);
        } catch (e) {
        console.error(e);
        setError('Error al crear el libro (revisa validaciones del backend)');
        } finally {
        setLoading(false);
        }
    }

    async function handleDelete(id) {
        if (!window.confirm('¿Seguro que quieres eliminar este libro?')) return;

        try {
        setLoading(true);
        setError('');
        await deleteLibro(id);
        setLibros((prev) => prev.filter((libro) => libro.id !== id));
        } catch (e) {
        console.error(e);
        setError('Error al eliminar el libro');
        } finally {
        setLoading(false);
        }
    }

    function handleAddToCart(libro) {
        addToCart(libro);
    }

    return (
        <main className="container">
        <h2 className="mb-3">Gestión de Libros</h2>

        {error && <Alert variant="danger">{error}</Alert>}

        <Row className="mb-4">
            <Col md={6}>
            <h4>Nuevo libro</h4>
            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-2">
                <Form.Label>Título</Form.Label>
                <Form.Control
                    name="titulo"
                    value={form.titulo}
                    onChange={handleChange}
                    required
                />
                </Form.Group>

                <Form.Group className="mb-2">
                <Form.Label>Autor</Form.Label>
                <Form.Control
                    name="autor"
                    value={form.autor}
                    onChange={handleChange}
                    required
                />
                </Form.Group>

                <Form.Group className="mb-2">
                <Form.Label>Año de publicación</Form.Label>
                <Form.Control
                    type="number"
                    name="anioPublicacion"
                    value={form.anioPublicacion}
                    onChange={handleChange}
                    min="0"
                />
                </Form.Group>

                <Form.Group className="mb-2">
                <Form.Label>Género</Form.Label>
                <Form.Control
                    name="genero"
                    value={form.genero}
                    onChange={handleChange}
                />
                </Form.Group>

                <Form.Group className="mb-2">
                <Form.Label>Stock</Form.Label>
                <Form.Control
                    type="number"
                    name="stock"
                    value={form.stock}
                    onChange={handleChange}
                    min="0"
                />
                </Form.Group>

                <Form.Group className="mb-3">
                <Form.Label>Precio</Form.Label>
                <Form.Control
                    type="number"
                    step="0.01"
                    name="precio"
                    value={form.precio}
                    onChange={handleChange}
                    min="0"
                />
                </Form.Group>

                <Button type="submit" disabled={loading}>
                {loading ? 'Guardando...' : 'Guardar libro'}
                </Button>
            </Form>
            </Col>
        </Row>

        <h4>Listado de libros</h4>
        {loading && <Spinner animation="border" />}

        {!loading && libros.length === 0 && (
            <p>No hay libros registrados.</p>
        )}

        {!loading && libros.length > 0 && (
            <Table striped bordered hover size="sm" className="mt-2">
            <thead>
                <tr>
                <th>ID</th>
                <th>Título</th>
                <th>Autor</th>
                <th>Año</th>
                <th>Género</th>
                <th>Stock</th>
                <th>Precio</th>
                <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
                {libros.map((libro) => (
                <tr key={libro.id}>
                    <td>{libro.id}</td>
                    <td>{libro.titulo}</td>
                    <td>{libro.autor}</td>
                    <td>{libro.anioPublicacion}</td>
                    <td>{libro.genero}</td>
                    <td>{libro.stock}</td>
                    <td>{libro.precio}</td>
                    <td>
                    <Button
                        variant="success"
                        size="sm"
                        className="me-2"
                        onClick={() => handleAddToCart(libro)}
                    >
                        Agregar al carrito
                    </Button>
                    <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDelete(libro.id)}
                    >
                        Borrar
                    </Button>
                    </td>
                </tr>
                ))}
            </tbody>
            </Table>
        )}
        </main>
    );
}
