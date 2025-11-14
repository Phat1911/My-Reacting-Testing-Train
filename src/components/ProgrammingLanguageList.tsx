const ProgrammingLanguageList = ({ languages }: { languages: string[] }) => {
    if (languages.length === 0) {
        return <div>
            <p>No programming languages found.</p>
        </div>
    }

    return (
        <div>
            <ul>
                {languages.map((language, id) => (
                    <li key={id}>{language}</li>
                ))}
            </ul>
        </div>
    )
}

export default ProgrammingLanguageList