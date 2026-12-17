import React from 'react'
import styles from './CoreValueSection.module.css'

const CoreValueSection = ({values=[]}) => {
  return (
   <section className={styles.valuesSection}>
        <div className={styles.valuesInner}>
          <div className={styles.centeredHeader}>
            <h2 className={styles.sectionTitle}>Our Core Values</h2>
            <p className={styles.paragraph}>
              The principles that shape our work and guide how we support each other.
            </p>
          </div>

          <div className={styles.valuesGrid}>
            {values.map((value) => (
              <div key={value.title} className={styles.valueCard}>
                <h3 className={styles.valueTitle}>{value.title}</h3>
                <p className={styles.valueText}>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
  )
}

export default CoreValueSection