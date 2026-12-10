function Navigation({ links }) {
    return (
        <nav className="main-nav">
            <button className="menu-toggle" type="button">
                <span className="hamburger-line"></span>
                <span className="hamburger-line"></span>
                <span className="hamburger-line"></span>
            </button>

            <ul className="nav-links">
                {links.map(link => (
                    <li key={link.href}>
                        <a href={link.href} className="nav-link">{link.label}</a>
                    </li>
                ))}
            </ul>
        </nav>
    )
}

export default Navigation
