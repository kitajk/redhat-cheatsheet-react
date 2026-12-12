import { useEffect, useState } from 'react'

import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import CheatsheetSection from './components/CheatsheetSection.jsx'
import SchemasSection from './components/SchemasSection.jsx'
import FaqSection from './components/FaqSection.jsx'
import Footer from './components/Footer.jsx'

import navigation from './data/navigation.js'
import categories from './data/categories.js'
import commands from './data/commands.json'
import schemas from './data/schemas.js'
import faq from './data/faq.js'
import footerLinks from './data/footerLinks.js'

function loadFavorites() {
    try {
        const saved = JSON.parse(localStorage.getItem('favorites'))
        return Array.isArray(saved) ? saved.filter(id => typeof id === 'string') : []
    } catch {
        return []
    }
}

function matchesCategory(item, category, favorites) {
    if (category === 'all') return true
    if (category === 'favorites') return favorites.includes(item.id)
    return item.category === category
}

function filterModules(modules, category, query, favorites) {
    const search = query.trim().toLowerCase()

    return modules.filter(item => {
        const matchesCat = matchesCategory(item, category, favorites)
        if (!matchesCat) return false
        if (!search) return true

        const matchTitle = item.title.toLowerCase().includes(search)
        const matchCat = item.categoryLabel.toLowerCase().includes(search)
        const matchCmd = item.commands.some(cmd =>
            cmd.desc.toLowerCase().includes(search) || cmd.code.toLowerCase().includes(search)
        )

        return matchTitle || matchCat || matchCmd
    })
}

function App() {
    const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')
    const [query, setQuery] = useState('')
    const [activeCategory, setActiveCategory] = useState('all')
    const [favorites, setFavorites] = useState(loadFavorites)

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme)
        localStorage.setItem('theme', theme)
    }, [theme])

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites))
    }, [favorites])

    function toggleTheme() {
        setTheme(current => (current === 'dark' ? 'light' : 'dark'))
    }

    function toggleFavorite(id) {
        setFavorites(current =>
            current.includes(id) ? current.filter(favoriteId => favoriteId !== id) : [...current, id]
        )
    }

    const filteredModules = filterModules(commands, activeCategory, query, favorites)
    const favoritesCount = commands.filter(item => favorites.includes(item.id)).length
    const showFavoritesEmpty = activeCategory === 'favorites' && favoritesCount === 0

    return (
        <>
            <Header links={navigation} theme={theme} onToggleTheme={toggleTheme} />

            <main>
                <Hero
                    categories={categories}
                    query={query}
                    onQueryChange={setQuery}
                    activeCategory={activeCategory}
                    onCategoryChange={setActiveCategory}
                />
                <CheatsheetSection
                    modules={filteredModules}
                    totalCount={commands.length}
                    favorites={favorites}
                    favoritesCount={favoritesCount}
                    showFavoritesEmpty={showFavoritesEmpty}
                    onToggleFavorite={toggleFavorite}
                />
                <SchemasSection schemas={schemas} />
                <FaqSection items={faq} />
            </main>

            <Footer links={footerLinks} />
        </>
    )
}

export default App
