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

function App() {
    return (
        <>
            <Header links={navigation} />

            <main>
                <Hero categories={categories} />
                <CheatsheetSection modules={commands} />
                <SchemasSection schemas={schemas} />
                <FaqSection items={faq} />
            </main>

            <Footer links={footerLinks} />
        </>
    )
}

export default App
