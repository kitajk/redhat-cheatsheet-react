import RichText from './RichText.jsx'

function FaqItem({ question, answer }) {
    return (
        <article className="faq-item">
            <h3>
                <button type="button" className="faq-trigger">
                    <span>{question}</span>
                    <span className="faq-icon">+</span>
                </button>
            </h3>
            <div className="faq-panel" hidden>
                <p><RichText parts={answer} /></p>
            </div>
        </article>
    )
}

export default FaqItem
