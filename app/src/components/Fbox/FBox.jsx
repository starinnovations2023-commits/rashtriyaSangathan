import React from 'react'
import GlowingCta from '../GlowingCta'
import Image from 'next/image'
import styles from './FBos.module.css'

export default function FBox() {
  
  return (
    <>
      <div className={styles.gridContainer}>
  <div className={styles.gridItem}>
    <Image src="/gt1.png" alt="Sample image" width={100} height={100}/>
  </div>
  <div className={`${styles.gridItem}, $(styles.description}`}>
  <br></br>
    <h2>Image Title</h2>
    <br></br>
    <p>This is the description of the image. Add your content here.</p>
  </div>
</div>
    </>
  )
}

