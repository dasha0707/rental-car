import Image from 'next/image';
import Link from 'next/link';
import type { Car } from '@/types/car';
import styles from './CarCard.module.css';

export default function CarCard({ car }: { car: Car }) {
  const mileage = car.mileage.toLocaleString('en-US').replaceAll(',', ' ');

  return (
    <article className={styles.card}>
      <div className={styles.photo}>
        <Image src={car.img} alt={`${car.brand} ${car.model}`} fill sizes="244px" unoptimized />
      </div>
      <div className={styles.description}>
        <div className={styles.heading}>
          <h2>{car.brand} <span>{car.model}</span>, {car.year}</h2>
          <p>${car.rentalPrice}</p>
        </div>
        <div className={styles.info}>
          <p><span>{car.location.city}</span><span>{car.location.country}</span><span>{car.rentalCompany}</span></p>
          <p><span>{car.type}</span><span>{mileage} km</span></p>
        </div>
      </div>
      <Link href={`/catalog/${car.id}`} target="_blank" rel="noopener noreferrer" className={`primary-button ${styles.button}`}>
        Read more
      </Link>
    </article>
  );
}
