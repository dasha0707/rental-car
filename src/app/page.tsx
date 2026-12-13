import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <section className={styles.hero} style={{ backgroundImage: 'url(/hero.png)' }}>
        <div className={styles.content}>
          <h1>Find your perfect rental car</h1>
          <p>Reliable and budget-friendly rentals for any journey</p>
          <Link href="/catalog" className={`primary-button ${styles.button}`}>View Catalog</Link>
        </div>
      </section>
    </main>
  );
}
