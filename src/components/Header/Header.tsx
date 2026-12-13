'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Header.module.css';

export default function Header() {
  const pathname = usePathname();
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" aria-label="RentalCar home" className={styles.logo}>
          <Image src="/logo.svg" alt="RentalCar" width={101} height={16} unoptimized />
        </Link>
        <nav aria-label="Main navigation" className={styles.nav}>
          <Link href="/" className={pathname === '/' ? styles.active : undefined} aria-current={pathname === '/' ? 'page' : undefined}>Home</Link>
          <Link href="/catalog" className={pathname === '/catalog' ? styles.active : undefined} aria-current={pathname === '/catalog' ? 'page' : undefined}>Catalog</Link>
        </nav>
      </div>
    </header>
  );
}
