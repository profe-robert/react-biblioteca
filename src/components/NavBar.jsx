// src/components/NavBar.jsx
import { Link } from 'react-router-dom';
import { Navbar, Nav, Container, Badge } from 'react-bootstrap';
import { useCart } from '../context/CartContext';

export default function NavBar() {
    const { cartCount } = useCart();

    return (
        <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
        <Container>
            <Navbar.Brand as={Link} to="/">
            Biblioteca React
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="main-navbar" />
            <Navbar.Collapse id="main-navbar">
            <Nav className="me-auto">
                <Nav.Link as={Link} to="/">Inicio</Nav.Link>
                <Nav.Link as={Link} to="/libros">Libros</Nav.Link>
            </Nav>
            <Nav>
                <Nav.Link as={Link} to="/libros">
                Carrito{' '}
                <Badge bg="success" pill>
                    {cartCount}
                </Badge>
                </Nav.Link>
            </Nav>
            </Navbar.Collapse>
        </Container>
        </Navbar>
    );
}
