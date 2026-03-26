import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import './PageStyles.css';

const Contact = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate form submission
        alert('¡Gracias por tu mensaje! Nos pondremos en contacto contigo pronto.');
    };

    return (
        <div className="page-container animate-fade-in">
            <div className="page-header bg-dark">
                <div className="container">
                    <h1 className="page-title text-white">Contacto y Admisiones</h1>
                    <p className="page-subtitle text-light">Estamos aquí para responder tus dudas y ayudarte a dar el primer paso en tu carrera de moda.</p>
                </div>
            </div>

            <section className="section">
                <div className="container">
                    <div className="contact-wrapper">
                        <div className="contact-info">
                            <h2>Información de Contacto</h2>
                            <p className="mb-4">Visita nuestras instalaciones o comunícate con un asesor para agendar un recorrido personalizado.</p>

                            <div className="info-item">
                                <div className="info-icon">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h4>Dirección</h4>
                                    <p>Av. de la Moda 123, Edificio Vogue, <br />Zona Centro, Ciudad, Bolivia</p>
                                </div>
                            </div>

                            <div className="info-item">
                                <div className="info-icon">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h4>Teléfonos</h4>
                                    <p>+591 71234567 <br /> +591 2 2456789</p>
                                </div>
                            </div>

                            <div className="info-item">
                                <div className="info-icon">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h4>Email</h4>
                                    <p>admisiones@vanityvogue.edu.bo <br /> info@vanityvogue.edu.bo</p>
                                </div>
                            </div>

                            <div className="info-item">
                                <div className="info-icon">
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <h4>Horario de Atención</h4>
                                    <p>Lunes - Viernes: 08:30 - 19:00 <br /> Sábados: 09:00 - 13:00</p>
                                </div>
                            </div>
                        </div>

                        <div className="contact-form-container">
                            <h2>Envíanos un Mensaje</h2>
                            <form className="contact-form" onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label htmlFor="name">Nombre Completo</label>
                                    <input type="text" id="name" required placeholder="Ej. Ana García" />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email">Correo Electrónico</label>
                                    <input type="email" id="email" required placeholder="tucorreo@ejemplo.com" />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="program">Programa de Interés</label>
                                    <select id="program" required>
                                        <option value="">Selecciona un programa</option>
                                        <option value="diseno">Diseño de Modas</option>
                                        <option value="patronaje">Patronaje Industrial</option>
                                        <option value="alta-costura">Alta Costura y Confección</option>
                                        <option value="marketing">Marketing de Moda</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="message">Mensaje o Consultas Adicionales</label>
                                    <textarea id="message" rows="5" required placeholder="Escribe tu mensaje aquí..."></textarea>
                                </div>

                                <button type="submit" className="btn btn-primary w-100">Enviar Solicitud</button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
