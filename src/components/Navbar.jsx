import { useState } from 'react';
import { FiBookOpen, FiMenu, FiX, FiPlus } from 'react-icons/fi';
import './Navbar.css';

const Navbar = ({ onAddBook }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className="navbar-brand">
                    <span className="navbar-icon"><FiBookOpen /></span>
                    <h1 className="navbar-title">Perpustakaan Digital</h1>
                </div>

                <button
                    className="navbar-toggle"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Toggle navigation"
                >
                    {isMenuOpen ? <FiX /> : <FiMenu />}
                </button>

                <div className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
                    <ul className="navbar-links">
                        <li><a href="#home" className="nav-link active">Beranda</a></li>
                        <li><a href="#catalog" className="nav-link">Katalog</a></li>
                    </ul>
                    <button className="btn-add-book" onClick={onAddBook}>
                        <span className="btn-icon"><FiPlus /></span>
                        Tambah Buku
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
