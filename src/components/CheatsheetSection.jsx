import ModuleCard from './ModuleCard.jsx'

function CheatsheetSection({ modules, totalCount }) {
    const isEmpty = modules.length === 0

    return (
        <section className="cheatsheet-section" id="sciaga">
            <div className="container">
                <div className="section-heading">
                    <h2>Moduły i procedury na egzamin</h2>
                    <p>Wyświetlanie modułów: {modules.length} z {totalCount}</p>
                </div>

                <div className="cheatsheet-grid">
                    {modules.map(module => (
                        <ModuleCard key={module.id} module={module} />
                    ))}
                </div>

                <div className="no-results" hidden={!isEmpty}>
                    <h3>Nie znaleziono pasującego tematu</h3>
                    <p>Spróbuj wpisać inne zagadnienie (np. <code>xfs</code>, <code>cron</code>, <code>nmcli</code>) lub
                        zresetuj filtr.</p>
                </div>
            </div>
        </section>
    )
}

export default CheatsheetSection
