import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear =2026

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Column 1: Brand Info */}
        <div>
          <Link href="/" className={styles.brandTitle}>
            MyBrand
          </Link>
          <p className={styles.brandText}>
            Building modern, fast, and responsive web experiences for our
            growing community of members and supporters.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className={styles.columnTitle}>Quick Links</h3>
          <ul className={styles.linkList}>
            <li>
              <Link href="/" className={styles.link}>
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className={styles.link}>
                About Us
              </Link>
            </li>
            <li>
              <Link href="/services" className={styles.link}>
                Services
              </Link>
            </li>
            <li>
              <Link href="/contact" className={styles.link}>
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Legal / Resources */}
        <div>
          <h3 className={styles.columnTitle}>Resources</h3>
          <ul className={styles.linkList}>
            <li>
              <Link href="/privacy-policy" className={styles.link}>
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className={styles.link}>
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/faq" className={styles.link}>
                FAQ
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Contact Info */}
        <div>
          <h3 className={styles.columnTitle}>Get in Touch</h3>
          <p className={styles.contactText}>Email: support@mybrand.com</p>
          <p className={styles.contactText}>Phone: +91 98765 43210</p>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className={styles.bottomBar}>
        <p>&copy; {currentYear} MyBrand. All rights reserved.</p>
        <div className={styles.socials}>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
          >
            Twitter
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
          >
            Instagram
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
