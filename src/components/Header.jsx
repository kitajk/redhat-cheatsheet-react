import Navigation from './Navigation.jsx'
import ThemeToggle from './ThemeToggle.jsx'

function Header({ links }) {
    return (
        <header className="site-header">
            <div className="container header-inner">
                <a href="#start" className="brand-logo">
                    <span className="logo-prompt">[root@rhel]#</span>
                    <span className="logo-text">CheatSheet</span>
                </a>

                <Navigation links={links} />

                <ThemeToggle />
            </div>
        </header>
    )
}

export default Header
