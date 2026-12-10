import FaqItem from './FaqItem.jsx'

function FaqSection({ items }) {
    return (
        <section className="faq-section" id="faq">
            <div className="container">
                <div className="section-heading">
                    <h2>Częste pytania i pułapki egzaminacyjne (FAQ)</h2>
                    <p>Najważniejsze zasady przed zakończeniem pracy na maszynie egzaminacyjnej.</p>
                </div>

                <div className="faq-list">
                    {items.map(item => (
                        <FaqItem key={item.id} question={item.question} answer={item.answer} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default FaqSection
