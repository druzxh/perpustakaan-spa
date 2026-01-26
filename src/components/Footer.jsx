import { FiBookOpen, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <span className="footer-icon"><FiBookOpen /></span>
                        <h3 className="footer-title">Perpustakaan Digital</h3>
                        <p className="footer-description">
                            Sistem manajemen katalog buku perpustakaan yang modern dan efisien.
                        </p>
                    </div>

                    <div className="footer-links">
                        <h4 className="footer-heading">Quick Links</h4>
                        <ul>
                            <li><a href="#home">Beranda</a></li>
                            <li><a href="#catalog">Katalog</a></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h4 className="footer-heading">Kategori</h4>
                        <ul>
                            <li><a href="#fiksi">Fiksi</a></li>
                            <li><a href="#non-fiksi">Non-Fiksi</a></li>
                            <li><a href="#teknologi">Teknologi</a></li>
                            <li><a href="#sains">Sains</a></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h4 className="footer-heading">Kontak</h4>
                        <ul className="footer-contact-list">
                            <li><FiMail className="contact-icon" /> info@itts.ac.id</li>
                            <li><FiPhone className="contact-icon" /> (021) 123-4567</li>
                            <li><FiMapPin className="contact-icon" /> Komplek Komersial BSD, South Tangerang City, Banten</li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {currentYear} PERPUSTAKAAN ITTS. All rights reserved.</p>
                    <div className="footer-social">
                        <a href="#" aria-label="Facebook"><FaFacebook /></a>
                        <a href="#" aria-label="Twitter"><FaTwitter /></a>
                        <a href="#" aria-label="Instagram"><FaInstagram /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
