function ModuleCard({ module, isFavorite, onToggleFavorite }) {
    const favoriteLabel = isFavorite ? 'Usuń z ulubionych' : 'Dodaj do ulubionych'

    return (
        <article className="module-card">
            <div className="module-header">
                <div className="module-header-top">
                    <span className="module-category">{module.categoryLabel}</span>
                    <button
                        type="button"
                        className={isFavorite ? 'favorite-btn active' : 'favorite-btn'}
                        aria-pressed={isFavorite}
                        aria-label={favoriteLabel}
                        title={favoriteLabel}
                        onClick={() => onToggleFavorite(module.id)}
                    >
                        {isFavorite ? '★' : '☆'}
                    </button>
                </div>
                <h3>{module.title}</h3>
            </div>
            <ul className="cmd-list">
                {module.commands.map((cmd, index) => (
                    <li key={index}>
                        <p className="cmd-desc">{cmd.desc}</p>
                        <pre className="cmd-code"><code>{cmd.code}</code></pre>
                    </li>
                ))}
            </ul>
        </article>
    )
}

export default ModuleCard
