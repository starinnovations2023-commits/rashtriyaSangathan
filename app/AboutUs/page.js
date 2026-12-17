import styles from '@/app/src/components/About/About.module.css';
import StatsCounter from '@/app/src/components/StatesCounter';
import GlowingCta from '@/app/src/components/GlowingCta';

export const metadata = {
  title: 'About Us | MyBrand',
  description: 'Learn more about our mission, story, and the team behind MyBrand.',
};

export default function AboutPage() {
  const ctadata={
    title : 'राष्ट्र की शक्ति ',
  description : 'Build faster, smoother web experiences with our modern components and clean architecture.',
  buttonText : 'Explore Now',
  href : '/services'}
  const values = [
    {
      title: 'Community First',
      description:
        'Every decision we make is guided by how much value and support it brings to our members.',
    },
    {
      title: 'Transparency & Trust',
      description:
        'We believe in open communication, honest collaboration, and keeping our supporters informed at every step.',
    },
    {
      title: 'Continuous Growth',
      description:
        'We embrace new ideas, modern technology, and shared learning to build lasting impact together.',
    },
  ];

  const teamMembers = [
    {
      name: 'Aarav Sharma',
      role: 'Founder & Lead Organizer',
      image: 'https://unsplash.com',
    },
    {
      name: 'Priya Verma',
      role: 'Head of Community',
      image: 'https://unsplash.com',
    },
    {
      name: 'Rohan Mehta',
      role: 'Operations & Outreach',
      image: 'https://unsplash.com',
    },
  ];

  return (
    <div className={styles.page}>
      {/* 1. Hero Section */}
      <section className={styles.hero}>
        <span className={styles.badge}>About Us</span>
        <h1 className={styles.heroTitle}>
          Building a Stronger Community Through Shared Purpose
        </h1>
        <p className={styles.heroSubtitle}>
          We started with a simple idea: bring dedicated people together, share
          knowledge openly, and create meaningful opportunities for everyone.
        </p>
      </section>

      {/* 2. Our Story Section */}
      <section className={styles.container}>
        <div className={styles.storyGrid}>
          <img
            src="https://unsplash.com"
            alt="Team collaborating together"
            className={styles.storyImage}
          />
          <div>
            <h2 className={styles.sectionTitle}>Our Story & Mission</h2>
            <p className={styles.paragraph}>
              What began as a small group of passionate individuals has grown into
              a thriving network of members, mentors, and supporters working
              toward common goals.
            </p>
            <p className={styles.paragraph}>
              Our mission is to provide accessible resources, foster genuine
              connections, and empower every member to contribute and succeed.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Animated Stats Counter (Reused Component) */}
      <StatsCounter visitors={225000} members={8450} supporters={3200} />

      {/* 4. Core Values Section */}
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

      {/* 5. Leadership / Team Section */}
      <section className={styles.container}>
        <div className={styles.centeredHeader}>
          <h2 className={styles.sectionTitle}>Meet Our Team</h2>
          <p className={styles.paragraph}>
            The people working behind the scenes to keep our community growing.
          </p>
        </div>

        <div className={styles.teamGrid}>
          {teamMembers.map((member) => (
            <div key={member.name} className={styles.teamCard}>
              <img
                src={member.image}
                alt={member.name}
                className={styles.teamPhoto}
              />
              <div className={styles.teamInfo}>
                <h3 className={styles.memberName}>{member.name}</h3>
                <p className={styles.memberRole}>{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Glowing Call-to-Action (Reused Component) */}
      <GlowingCta data={ctadata}
      />
    </div>
  );
}
