import { useState } from 'react';
import './PageStyles.css';

const Gallery = () => {
    const [activeFilter, setActiveFilter] = useState('Todos');

    const filters = ['Todos', 'Pasarela', 'Bocetos', 'Talleres'];

    const images = [
        { id: 1, category: 'Pasarela', url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
        { id: 2, category: 'Talleres', url: 'https://images.unsplash.com/photo-1605289982774-9a6fef564df8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
        { id: 3, category: 'Bocetos', url: 'https://images.unsplash.com/photo-1590481977717-313583ca9dd4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
        { id: 4, category: 'Pasarela', url: 'https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
        { id: 5, category: 'Talleres', url: 'https://images.unsplash.com/photo-1605289982745-f02ceb6528d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
        { id: 6, category: 'Bocetos', url: 'https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    ];

    const filteredImages = activeFilter === 'Todos'
        ? images
        : images.filter(img => img.category === activeFilter);

    return (
        <div className="page-container animate-fade-in">
            <div className="page-header bg-dark">
                <div className="container">
                    <h1 className="page-title text-white">Galería de Talento</h1>
                    <p className="page-subtitle text-light">Descubre las creaciones y el trabajo diario de nuestros talentosos estudiantes.</p>
                </div>
            </div>

            <section className="section">
                <div className="container">
                    <div className="gallery-filters">
                        {filters.map(filter => (
                            <button
                                key={filter}
                                className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
                                onClick={() => setActiveFilter(filter)}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>

                    <div className="gallery-grid">
                        {filteredImages.map(img => (
                            <div key={img.id} className="gallery-item">
                                <img src={img.url} alt={`Gallery item ${img.id}`} loading="lazy" />
                                <div className="gallery-overlay">
                                    <span>{img.category}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Gallery;
