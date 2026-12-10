function Hero({ categories }) {
    return (
        <section className="hero-section" id="start">
            <div className="container hero-container">
                <p className="hero-badge">Egzamin EX200 - Red Hat Enterprise Linux 9</p>
                <h1>Poradniki dla administratora RHEL</h1>
                <p className="hero-subtitle">
                    Szybkie przypomnienie najważniejszych komend i struktur plików konfiguracyjnych wymaganych na
                    egzaminie RHCSA.
                </p>

                <div className="search-panel">
                    <input type="search" className="search-input"
                        placeholder="Wpisz komendę lub usługę (np. lvextend, semanage, podman, fstab, chmod)..." />

                    <div className="filter-bar">
                        {categories.map(category => (
                            <button
                                key={category.id}
                                type="button"
                                className={category.id === 'all' ? 'filter-btn active' : 'filter-btn'}
                            >
                                {category.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero
