import RichText from './RichText.jsx'

function FaqItem({ question, answer, isOpen, onToggle }) {
    return (
        <article className="faq-item">
            <h3>
                <button type="button" className="faq-trigger" onClick={onToggle}>
                    <span>{question}</span>
                    <span className="faq-icon">{isOpen ? '-' : '+'}</span>
                </button>
            </h3>
            <div className="faq-panel" hidden={!isOpen}>
                <p><RichText parts={answer} /></p>
            </div>
        </article>
    )
}

export default FaqItem
