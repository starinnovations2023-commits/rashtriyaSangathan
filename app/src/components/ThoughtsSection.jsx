import styles from './ThoughtsSection.module.css';

export default function ThoughtsSection({
  badge = 'Community Voices',
  title = 'Thoughts From Our Leaders & Members',
  subtitle = 'Read what key contributors, mentors, and supporters have to say about our shared vision and journey.',
  thoughts = [],
}) {
  return (
    <section className={styles.section}>
      {/* Top Message Container */}
      <div className={styles.headerContainer}>
        {badge && <span className={styles.badge}>{badge}</span>}
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.subtitle}>{subtitle}</p>
      </div>

      {/* Cards Grid */}
      <div className={styles.grid}>
        {thoughts.map((item, index) => (
          <article key={item.id || index} className={styles.card}>
            <div>
              <div className={styles.quoteIcon}>&ldquo;</div>
              <p className={styles.message}>{item.thought}</p>
            </div>

            <div className={styles.person}>
              <img
                src={item.avatar}
                alt={item.name}
                className={styles.avatar}
              />
              <div>
                <h3 className={styles.name}>{item.name}</h3>
                <p className={styles.role}>{item.role}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
