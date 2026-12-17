import React from 'react'
import styles from './Contribute.module.css'
const ContributeBox = () => {
  return (
    <div>
    <section className={styles.hero}>
        <span className={styles.badge}>Support Our Mission</span>
        <h1 className={styles.heroTitle}>
          Every Contribution Helps Our Community Grow
        </h1>
        <p className={styles.heroSubtitle}>
          Whether you support us financially, volunteer your time, or share your
          skills, you play a vital role in building something meaningful.
        </p>
      </section>
      </div>
  )
}

export default ContributeBox