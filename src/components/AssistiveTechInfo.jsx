export default function AssistiveTechInfo({ emojiData, matchedCards }) {
    return (
        <section
            className="sr-only"
            aria-live="polite"
            aria-atomics="true"
        >
            <h2>Game status</h2>
            <p>Number of matched pairs {matchedCards.length / 2}</p>
            <p>Number of cards left to match {emojiData.length - matchedCards.lenght}</p>
        </section>
    )
}