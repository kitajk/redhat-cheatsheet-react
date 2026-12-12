import ModuleCard from './ModuleCard.jsx'

function CheatsheetSection({ modules, totalCount, favorites, favoritesCount, showFavoritesEmpty, onToggleFavorite }) {
    const isEmpty = modules.length === 0

    return (
        <section className="cheatsheet-section" id="sciaga">
            <div className="container">
                <div className="section-heading">
                    <h2>Moduły i procedury na egzamin</h2>
                    <p>
                        Wyświetlanie modułów: {modules.length} z {totalCount}
                        <span className="favorites-count">Ulubione: {favoritesCount}</span>
                    </p>
                </div>

                <div className="cheatsheet-grid">
                    {modules.map(module => (
                        <ModuleCard
                            key={module.id}
                            module={module}
                            isFavorite={favorites.includes(module.id)}
                            onToggleFavorite={onToggleFavorite}
                        />
                    ))}
                </div>

                <div className="no-results" hidden={!isEmpty || showFavoritesEmpty}>
                    <h3>Nie znaleziono pasującego tematu</h3>
                    <p>Spróbuj wpisać inne zagadnienie (np. <code>xfs</code>, <code>cron</code>, <code>nmcli</code>) lub
                        zresetuj filtr.</p>
                </div>

                <div className="no-results favorites-empty" hidden={!showFavoritesEmpty}>
                    <h3>Nie masz jeszcze ulubionych modułów – kliknij ☆ na karcie, aby dodać</h3>
                </div>
            </div>
        </section>
    )
}

export default CheatsheetSection
