import ModuleCard from './ModuleCard.jsx'

function CheatsheetSection({ modules }) {
    return (
        <section className="cheatsheet-section" id="sciaga">
            <div className="container">
                <div className="section-heading">
                    <h2>Moduły i procedury na egzamin</h2>
                    <p>Wyświetlanie modułów: {modules.length} z {modules.length}</p>
                </div>

                <div className="cheatsheet-grid">
                    {modules.map(module => (
                        <ModuleCard key={module.id} module={module} />
                    ))}
                </div>

                <div className="no-results" hidden>
                    <h3>Nie znaleziono pasującego tematu</h3>
                    <p>Spróbuj wpisać inne zagadnienie (np. <code>xfs</code>, <code>cron</code>, <code>nmcli</code>) lub
                        zresetuj filtr.</p>
                </div>
            </div>
        </section>
    )
}

export default CheatsheetSection
