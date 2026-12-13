'use client';

import { useQuery } from '@tanstack/react-query';
import Image from 'next/image';
import Link from 'next/link';
import { FiMapPin, FiCheckCircle, FiCalendar, FiSettings } from 'react-icons/fi';
import { PiCar, PiGasPump, PiRoadHorizon } from 'react-icons/pi';
import { fetchCar } from '@/services/carService';
import BookingForm from '@/components/BookingForm/BookingForm';
import styles from './CarDetails.module.css';

export default function CarDetails({ carId }: { carId: string }) {
  const { data: car, isPending, isError, refetch } = useQuery({
    queryKey: ['car', carId],
    queryFn: ({ signal }) => fetchCar(carId, signal),
  });

  if (isPending) {
    return <main className={`container ${styles.status}`} role="status"><span className={styles.spinner} />Loading car details…</main>;
  }
  if (isError || !car) {
    return (
      <main className={`container ${styles.status}`}>
        <h1>Car details unavailable</h1>
        <p>We could not load this car. Please try again or return to the catalog.</p>
        <button className="primary-button" onClick={() => void refetch()}>Try again</button>
        <Link href="/catalog" className={styles.back}>Back to catalog</Link>
      </main>
    );
  }

  const article = car.img.match(/\/(\d+)(?:[-.]|$)/)?.[1];
  const specifications = [
    { label: 'Year', value: car.year, Icon: FiCalendar },
    { label: 'Type', value: car.type, Icon: PiCar },
    { label: 'Fuel Consumption', value: car.fuelConsumption, Icon: PiGasPump },
    { label: 'Engine', value: car.engine, Icon: FiSettings },
    { label: 'Mileage', value: `${car.mileage} km`, Icon: PiRoadHorizon },
  ];

  return (
    <main className={`container ${styles.details}`}>
      <div className={styles.left}>
        <div className={styles.photo}>
          <Image src={car.img} alt={`${car.brand} ${car.model}`} fill sizes="(max-width: 760px) 100vw, 640px" unoptimized />
        </div>
        <BookingForm carId={car.id} />
      </div>
      <article className={styles.info}>
        <div className={styles.intro}>
          <div className={styles.heading}>
            <h1>{car.brand} {car.model}, {car.year}</h1>
            {article && <span>Article: {article}</span>}
          </div>
          <p className={styles.location}><FiMapPin aria-hidden="true" />{car.location.city}, {car.location.country}</p>
          <p className={styles.price}>${car.rentalPrice}</p>
          <p className={styles.description}>{car.description}</p>
        </div>
        <div className={styles.sections}>
          <section>
            <h2>Rental Conditions:</h2>
            <ul>{car.rentalConditions.map((condition, index) => <li key={index}><FiCheckCircle aria-hidden="true" />{condition}</li>)}</ul>
          </section>
          <section>
            <h2>Car Specifications:</h2>
            <ul>{specifications.map(({ label, value, Icon }) => <li key={label}><Icon aria-hidden="true" />{label}: {value}</li>)}</ul>
          </section>
          <section>
            <h2>Features</h2>
            <ul>{car.features.map((feature, index) => <li key={index}><FiCheckCircle aria-hidden="true" />{feature}</li>)}</ul>
          </section>
        </div>
      </article>
    </main>
  );
}
