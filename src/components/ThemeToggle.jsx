function ThemeToggle({ theme, onToggle }) {
    const isDark = theme === 'dark'

    return (
        <button className="theme-toggle" type="button" onClick={onToggle}>
            <span>{isDark ? '☀️' : '🌙'}</span>
            <span>{isDark ? 'Jasny' : 'Ciemny'}</span>
        </button>
    )
}

export default ThemeToggle
