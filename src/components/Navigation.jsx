import { useState } from 'react'

function Navigation({ links }) {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <nav className="main-nav">
            <button className="menu-toggle" type="button" onClick={() => setIsOpen(open => !open)}>
                <span className="hamburger-line"></span>
                <span className="hamburger-line"></span>
                <span className="hamburger-line"></span>
            </button>

            <ul className={isOpen ? 'nav-links open' : 'nav-links'}>
                {links.map(link => (
                    <li key={link.href}>
                        <a href={link.href} className="nav-link" onClick={() => setIsOpen(false)}>
                            {link.label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    )
}

export default Navigation
