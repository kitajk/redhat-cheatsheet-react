const tags = {
    code: 'code',
    em: 'em',
    strong: 'strong',
}

function RichText({ parts }) {
    return parts.map((part, index) => {
        if (typeof part === 'string') {
            return part
        }

        const Tag = tags[part.type]
        return <Tag key={index}>{part.text}</Tag>
    })
}

export default RichText
