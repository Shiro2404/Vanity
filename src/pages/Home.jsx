import { Link } from 'react-router-dom';
import { ArrowRight, Star, Award, BookOpen } from 'lucide-react';
import './Home.css';

const Home = () => {
    return (
        <div className="home-page animate-fade-in">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-overlay"></div>
                <div className="container hero-content">
                    <span className="hero-subtitle">Instituto Politécnico de Moda</span>
                    <h1 className="hero-title">Donde el Talento <br /> se Encuentra con el <span className="text-accent">Estilo</span></h1>
                    <p className="hero-description">
                        Formando a la próxima generación de diseñadores, patronistas y expertos en moda con estándares internacionales y pasión por la excelencia.
                    </p>
                    <div className="hero-actions">
                        <Link to="/courses" className="btn btn-primary">
                            Descubrir Carreras <ArrowRight size={18} className="ml-2" />
                        </Link>
                        <Link to="/contact" className="btn btn-outline hero-btn-outline">
                            Solicitar Información
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="section features-section">
                <div className="container">
                    <div className="section-header text-center mb-5">
                        <h2 className="section-title">¿Por Qué Elegirnos?</h2>
                        <p className="section-subtitle">Nuestra metodología de enseñanza está diseñada para tu éxito integral en la industria de la moda contemporánea.</p>
                    </div>

                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon-wrapper">
                                <Award className="feature-icon" />
                            </div>
                            <h3>Excelencia Académica</h3>
                            <p>Docentes con experiencia internacional en la industria de la alta costura y diseño comercial.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon-wrapper">
                                <BookOpen className="feature-icon" />
                            </div>
                            <h3>Práctica desde el Día 1</h3>
                            <p>Talleres equipados con tecnología de punta para Patronaje, Confección y Diseño Digital.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon-wrapper">
                                <Star className="feature-icon" />
                            </div>
                            <h3>Conexión con la Industria</h3>
                            <p>Convenios con marcas reconocidas y pasarelas anuales para mostrar tu talento al mundo real.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section cta-section">
                <div className="container cta-container">
                    <div className="cta-content">
                        <h2>Transforma tu Pasión en Profesión</h2>
                        <p>Inscripciones abiertas para el próximo semestre. Cupos limitados para garantizar enseñanza personalizada.</p>
                        <Link to="/contact" className="btn btn-primary mt-2">Postular Ahora</Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
