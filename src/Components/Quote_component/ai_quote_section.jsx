import styles from './ai_quote_section.module.css'

export function AIQuoteSection() {
  return (
    <section
      id="quote"
      className={styles.sectionWrapper}
      aria-label="Guiding Quote"
    >
      <figure className={styles.quoteCard}>
        <div className={styles.paletteBar} aria-hidden="true">
          <span className={`${styles.pixelTile} ${styles.tileBlue}`} />
          <span className={`${styles.pixelTile} ${styles.tileRed}`} />
          <span className={`${styles.pixelTile} ${styles.tileTangerine}`} />
          <span className={`${styles.pixelTile} ${styles.tileGold}`} />
          <span className={`${styles.pixelTile} ${styles.tileCustard}`} />
        </div>

        <div className={styles.quoteContent}>
          <span className={`${styles.quoteMark} ${styles.openQuote}`} aria-hidden="true">
            “
          </span>

          <blockquote className={styles.quoteBlock}>
            <p className={styles.quoteText}>
              I think if you have ability and talent in one way, you have it in all ways. I’m not a
              jack of all trades; I’m a master of many. I don’t feel there is anything I can’t do
              if I want to.
            </p>
          </blockquote>

          <span className={`${styles.quoteMark} ${styles.closeQuote}`} aria-hidden="true">
            ”
          </span>
        </div>

        <figcaption className={styles.authorRow}>
          <span className={styles.authorDash} aria-hidden="true" />
          <cite className={styles.authorName}>Evel Knievel</cite>
        </figcaption>
      </figure>
    </section>
  )
}

export default AIQuoteSection
