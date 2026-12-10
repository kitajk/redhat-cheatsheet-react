function ModuleCard({ module }) {
    return (
        <article className="module-card">
            <div className="module-header">
                <span className="module-category">{module.categoryLabel}</span>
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
