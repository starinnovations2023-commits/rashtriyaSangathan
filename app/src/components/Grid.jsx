import Image from 'next/image';
import styles from './Grid.module.css';

export default function Grid() {
  return (
    <section className={styles.gridContainer}>
      {/* Column 1 (Spans full height of both rows) */}
      <div className={`${styles.card} ${styles.leftColumn}`}>
        <h2 className={styles.title}>Featured Main Card</h2>
        <p className={styles.text}>
          <Image src="/baba.jpeg" width={100} height={100} alt="baba saheb"/>
        </p>
      </div>

      {/* Column 2 - Row 1 */}
      <div className={`${styles.card} ${styles.rightTop}`}>
        <h3 className={styles.title}>Top Right Card</h3>
        <p className={styles.text}>First row in the second column.</p>
      </div>

      {/* Column 2 - Row 2 */}
      <div className={`${styles.card} ${styles.rightBottom}`}>
        <h3 className={styles.title}>Bottom Right Card</h3>
        <p className={styles.text}>Second row in the second column.</p>
      </div>
    </section>
  );
}
