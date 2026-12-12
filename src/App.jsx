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

function filterModules(modules, category, query) {
    const search = query.trim().toLowerCase()

    return modules.filter(item => {
        const matchesCat = category === 'all' || item.category === category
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

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme)
        localStorage.setItem('theme', theme)
    }, [theme])

    function toggleTheme() {
        setTheme(current => (current === 'dark' ? 'light' : 'dark'))
    }

    const filteredModules = filterModules(commands, activeCategory, query)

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
                <CheatsheetSection modules={filteredModules} totalCount={commands.length} />
                <SchemasSection schemas={schemas} />
                <FaqSection items={faq} />
            </main>

            <Footer links={footerLinks} />
        </>
    )
}

export default App
