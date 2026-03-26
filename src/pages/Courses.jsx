import { ArrowRight } from 'lucide-react';
import './PageStyles.css';

const Courses = () => {
    const programs = [
        {
            id: 1,
            title: "Diseño de Modas",
            duration: "3 Años",
            description: "Aprende a conceptualizar, dibujar y crear colecciones completas. Domina las tendencias globales y desarrolla tu propia identidad de marca.",
            image: "https://images.unsplash.com/photo-1537832816519-689ad163238b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
            id: 2,
            title: "Patronaje Industrial",
            duration: "2 Años",
            description: "Especialízate en la arquitectura de la prenda. Técnicas precisas para transformar un diseño bidimensional en una obra tridimensional perfecta.",
            image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
            id: 3,
            title: "Alta Costura y Confección",
            duration: "2 Años",
            description: "Domina el arte de la aguja. Acabados a mano, trabajo con pedrería, encajes y técnicas tradicionales para vestidos de noche y novias.",
            image: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
            id: 4,
            title: "Marketing y Negocios de Moda",
            duration: "1 Año",
            description: "Comprende el lado comercial: branding, retail, comercio electrónico y cómo llevar una marca al éxito internacional.",
            image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        }
    ];

    return (
        <div className="page-container animate-fade-in">
            <div className="page-header">
                <div className="container">
                    <h1 className="page-title">Nuestras Carreras</h1>
                    <p className="page-subtitle">Programas técnicos y especializados para formar líderes en la industria de la indumentaria.</p>
                </div>
            </div>

            <section className="section">
                <div className="container">
                    <div className="programs-grid">
                        {programs.map(program => (
                            <div key={program.id} className="program-card">
                                <div className="program-image">
                                    <img src={program.image} alt={program.title} />
                                    <span className="program-duration badge">{program.duration}</span>
                                </div>
                                <div className="program-content">
                                    <h3 className="program-title">{program.title}</h3>
                                    <p className="program-desc">{program.description}</p>
                                    <a href="/contact" className="program-link">
                                        Ver Plan de Estudios <ArrowRight size={16} />
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Courses;
