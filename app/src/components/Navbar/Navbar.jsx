'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';
import Image from 'next/image';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    
    { name: 'मुख्य पृष्ठ', href: '/' },
    { name: 'हमारा परिचय', href: '/AboutUs' },
    { name: 'आयोजन', href: '/Services' },
    { name: 'संपर्क', href: '/contactUs' },
    { name: 'सहयोग', href: '/contribute' }
  ];

  const closeMenu = () => setIsOpen(false);

  return (
    <header className={styles.navbar}>
      <div className={styles.container}>
        {/* Brand Logo */}
        <Link href="/" className={styles.logo} onClick={closeMenu}>
           <Image
          src="/rashtriyaangathan.png"      
          alt="Brand Logo"
          width={100}          
          height={100}         
          className={styles.logo}
          priority             
        />
        
        </Link>
        <Link href="/" className={styles.logo}>
         <span className={styles.brandName}>राष्ट्रीय महासंगठन</span> 
        </Link>
        {/* Animated Hamburger Icon */}
        <button
          className={`${styles.menuBtn} ${isOpen ? styles.open : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          <span className={styles.bar}></span>
          <span className={styles.bar}></span>
          <span className={styles.bar}></span>
        </button>

        {/* Navigation Links */}
        <ul className={`${styles.navLinks} ${isOpen ? styles.showMenu : ''}`}>
          {navItems.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`${styles.link} ${isActive ? styles.active : ''}`}
                  onClick={closeMenu}
                >
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
}
