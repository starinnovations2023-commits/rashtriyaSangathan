import Link from 'next/link';
import styles from './GlowingCta.module.css';



export default function GlowingCta({data
}) {
  return (
    <section className={styles.container}>
      <h2 className={styles.heading}>{data.title}</h2>
      <p className={styles.description}>{data.description}</p>
      <Link href={data.href} className={styles.glowButton}>
        {data.buttonText}
      </Link>
    </section>
  );
}
