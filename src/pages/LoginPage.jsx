import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
    Container,
    Row,
    Col,
    Card,
    Form,
    Button,
    Alert,
    Spinner,
} from "react-bootstrap";

const LoginPage = () => {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [form, setForm] = useState({ username: "", password: "" });
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setLoading(true);
        try {
        await login(form.username, form.password);
        navigate("/libros"); // ruta protegida
        } catch (err) {
        console.error(err);
        setError("Usuario o contraseña incorrectos");
        } finally {
        setLoading(false);
        }
    };

    return (
        <Container className="mt-5">
        <Row className="justify-content-center">
            <Col xs={12} sm={8} md={6} lg={4}>
            <Card>
                <Card.Body>
                <Card.Title className="mb-4 text-center">
                    Login Biblioteca
                </Card.Title>

                {error && (
                    <Alert variant="danger" className="py-2">
                    {error}
                    </Alert>
                )}

                <Form onSubmit={handleSubmit}>
                    <Form.Group controlId="username" className="mb-3">
                    <Form.Label>Usuario</Form.Label>
                    <Form.Control
                        type="text"
                        name="username"
                        value={form.username}
                        onChange={handleChange}
                        placeholder="Ingresa tu usuario"
                        required
                    />
                    </Form.Group>

                    <Form.Group controlId="password" className="mb-3">
                    <Form.Label>Contraseña</Form.Label>
                    <Form.Control
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Ingresa tu contraseña"
                        required
                    />
                    </Form.Group>

                    <div className="d-grid">
                    <Button type="submit" variant="primary" disabled={loading}>
                        {loading ? (
                        <>
                            <Spinner
                            as="span"
                            animation="border"
                            size="sm"
                            role="status"
                            aria-hidden="true"
                            className="me-2"
                            />
                            Ingresando...
                        </>
                        ) : (
                        "Ingresar"
                        )}
                    </Button>
                    </div>
                </Form>
                </Card.Body>
            </Card>
            </Col>
        </Row>
        </Container>
    );
};

export default LoginPage;
