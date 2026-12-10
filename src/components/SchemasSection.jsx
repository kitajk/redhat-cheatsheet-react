import SchemaCard from './SchemaCard.jsx'

function SchemasSection({ schemas }) {
    return (
        <section className="schemas-section" id="schematy">
            <div className="container">
                <div className="section-heading">
                    <h2>Schematy architektury</h2>
                    <p>Diagramy z dokumentacji RHEL 9 obrazujące LVM oraz SELinux.</p>
                </div>

                <div className="schemas-grid">
                    {schemas.map(schema => (
                        <SchemaCard key={schema.id} schema={schema} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default SchemasSection
