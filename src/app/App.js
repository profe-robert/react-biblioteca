// src/App.js
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavBar from '../components/NavBar';
import HomePage from '../pages/HomePage';
import LibrosPage from '../pages/LibrosPage';


import LoginPage from "../pages/LoginPage";
import PrivateRoute from "./PrivateRoute";
// import { useAuth } from "../context/AuthContext";

function App() {
  // const { isAuthenticated, username, logout } = useAuth();

  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<PrivateRoute><HomePage /></PrivateRoute>} />
        <Route path="/libros" element={<LibrosPage />} />
        <Route path="*" element={<LoginPage />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
