import RichText from './RichText.jsx'

function SchemaCard({ schema }) {
    return (
        <article className="schema-card">
            <figure className="schema-figure">
                <img src={schema.image} alt={schema.alt} width="600" height="360" />
                <figcaption>{schema.caption}</figcaption>
            </figure>
            <div className="schema-content">
                <h3>{schema.title}</h3>
                <p><RichText parts={schema.description} /></p>
            </div>
        </article>
    )
}

export default SchemaCard
