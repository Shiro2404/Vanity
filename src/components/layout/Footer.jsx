import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-col">
                    <Link to="/" className="brand footer-brand">
                        <span className="brand-text">VANITY</span>
                        <span className="brand-accent">VOGUE</span>
                    </Link>
                    <p className="footer-desc">
                        Forjando los talentos del mañana en el mundo de la alta costura y el diseño de moda.
                        Tu creatividad no tiene límites.
                    </p>
                    <div className="social-links">
                        <a href="#" className="social-icon"><Instagram size={20} /></a>
                        <a href="#" className="social-icon"><Facebook size={20} /></a>
                        <a href="#" className="social-icon"><Twitter size={20} /></a>
                    </div>
                </div>

                <div className="footer-col">
                    <h4 className="footer-title">Enlaces Rápidos</h4>
                    <ul className="footer-links">
                        <li><Link to="/">Inicio</Link></li>
                        <li><Link to="/courses">Carreras</Link></li>
                        <li><Link to="/gallery">Galería de Estudiantes</Link></li>
                        <li><Link to="/contact">Admisiones</Link></li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h4 className="footer-title">Contacto</h4>
                    <ul className="footer-contact">
                        <li>
                            <MapPin size={18} className="contact-icon" />
                            <span>Av. de la Moda 123, Zona Centro</span>
                        </li>
                        <li>
                            <Phone size={18} className="contact-icon" />
                            <span>+591 71234567</span>
                        </li>
                        <li>
                            <Mail size={18} className="contact-icon" />
                            <span>admisiones@vanityvogue.edu.bo</span>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                <div className="container">
                    <p>&copy; {new Date().getFullYear()} Vanity Vogue Instituto Técnico. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
