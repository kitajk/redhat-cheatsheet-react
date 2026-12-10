function Footer({ links }) {
    return (
        <footer className="site-footer" id="resources">
            <div className="container footer-grid">
                <div className="footer-brand">
                    <h2><span className="logo-prompt">[root@rhel]#</span> CheatSheet</h2>
                    <p>
                        Nieoficjalne źródło wiedzy o RHEL przygotowane w ramach projektu z przedmiotu Aplikacje
                        Internetowe.
                    </p>
                    <p className="legal-disclaimer">
                        <strong>Nota prawna:</strong> Strona nie jest oficjalnie
                        powiązana z firmą Red Hat, Inc.
                        Nazwy Red Hat, RHEL oraz RHCSA są zastrzeżonymi znakami towarowymi firmy Red Hat, Inc.
                    </p>
                </div>

                <div className="footer-nav">
                    <h3>Przydatne odnośniki zewnętrzne</h3>
                    <ul>
                        {links.map(link => (
                            <li key={link.href}>
                                <a href={link.href} target="_blank" rel="noopener noreferrer">
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="container footer-bottom">
                <p>&copy; 2026 Jakub Kita (kitajk). Projekt - Aplikacje Internetowe.</p>
                <a href="#top" className="back-to-top">Do góry</a>
            </div>
        </footer>
    )
}

export default Footer
