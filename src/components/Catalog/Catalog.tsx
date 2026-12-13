'use client';

import { useInfiniteQuery, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState, type FormEvent } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import CarCard from '@/components/CarCard/CarCard';
import { fetchCars, fetchFilterOptions } from '@/services/carService';
import type { CarFilters } from '@/types/car';
import styles from './Catalog.module.css';

const emptyFields = { brand: '', price: '', minMileage: '', maxMileage: '' };

function formatMileage(value: string) {
  return value.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function priceOptions(min: number, max: number) {
  const values = new Set<number>([min, max]);
  for (let price = Math.ceil(min / 10) * 10; price <= max; price += 10) {
    values.add(price);
  }
  return Array.from(values).sort((a, b) => a - b);
}

export default function Catalog() {
  const [fields, setFields] = useState(emptyFields);
  const [filters, setFilters] = useState<CarFilters>({});
  const [validationError, setValidationError] = useState('');
  const queryClient = useQueryClient();
  const options = useQuery({
    queryKey: ['car-filters'],
    queryFn: ({ signal }) => fetchFilterOptions(signal),
  });
  const carsQuery = useInfiniteQuery({
    queryKey: ['cars', filters],
    queryFn: ({ pageParam, signal }) => fetchCars(filters, pageParam, signal),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => Number(lastPage.page) < Number(lastPage.totalPages)
      ? Number(lastPage.page) + 1
      : undefined,
  });

  const cars = carsQuery.data?.pages.flatMap((page) => page.cars) ?? [];
  const prices = options.data ? priceOptions(options.data.price.min, options.data.price.max) : [];
  const hasFilters = Object.keys(filters).length > 0;

  function updateField(name: keyof typeof emptyFields, value: string) {
    setFields((previous) => ({ ...previous, [name]: value }));
    setValidationError('');
  }

  function applyFilters(next: CarFilters) {
    if (JSON.stringify(filters) === JSON.stringify(next)) {
      void queryClient.resetQueries({ queryKey: ['cars', filters], exact: true });
    } else {
      queryClient.removeQueries({ queryKey: ['cars', next], exact: true, type: 'inactive' });
      setFilters(next);
    }
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: CarFilters = {};
    if (fields.brand) next.brand = fields.brand;
    if (fields.price) next.price = Number(fields.price);
    if (fields.minMileage !== '') next.minMileage = Number(fields.minMileage);
    if (fields.maxMileage !== '') next.maxMileage = Number(fields.maxMileage);
    if (next.minMileage !== undefined && next.maxMileage !== undefined && next.minMileage > next.maxMileage) {
      setValidationError('Minimum mileage must not exceed maximum mileage.');
      return;
    }
    applyFilters(next);
  }

  function clearFilters() {
    setFields({ ...emptyFields });
    setValidationError('');
    applyFilters({});
  }

  return (
    <main className={`container ${styles.catalog}`}>
      <h1 className={styles.visuallyHidden}>Car catalog</h1>
      <form className={styles.filters} onSubmit={handleSearch}>
        <label className={styles.brand}>
          <span>Car brand</span>
          <div className={styles.selectWrap}>
            <select value={fields.brand} onChange={(event) => updateField('brand', event.target.value)} disabled={options.isPending || options.isError}>
              <option value="">Choose a brand</option>
              {options.data?.brands.map((brand) => <option key={brand} value={brand}>{brand}</option>)}
            </select>
            <FiChevronDown aria-hidden="true" />
          </div>
        </label>
        <label className={styles.price}>
          <span>Price/ 1 hour</span>
          <div className={styles.selectWrap}>
            <select value={fields.price} onChange={(event) => updateField('price', event.target.value)} disabled={options.isPending || options.isError}>
              <option value="">Choose a price</option>
              {prices.map((price) => <option key={price} value={price}>{price}</option>)}
            </select>
            <FiChevronDown aria-hidden="true" />
          </div>
        </label>
        <fieldset className={styles.mileage}>
          <legend>Car mileage / km</legend>
          <div className={styles.mileageInputs}>
            <input aria-label="Minimum mileage" placeholder="From" inputMode="numeric" value={formatMileage(fields.minMileage)} onChange={(event) => updateField('minMileage', event.target.value.replace(/\D/g, '').slice(0, 9))} />
            <input aria-label="Maximum mileage" placeholder="To" inputMode="numeric" value={formatMileage(fields.maxMileage)} onChange={(event) => updateField('maxMileage', event.target.value.replace(/\D/g, '').slice(0, 9))} />
          </div>
        </fieldset>
        <div className={styles.actions}>
          <button type="submit" className="primary-button">Search</button>
          <button type="button" className={styles.clear} onClick={clearFilters}>Clear filters</button>
        </div>
        {validationError && <p className={styles.validation} role="alert">{validationError}</p>}
      </form>
      {options.isError && <p className={styles.message} role="alert">Could not load filter options. <button onClick={() => void options.refetch()}>Try again</button></p>}
      {carsQuery.isPending ? (
        <div className={styles.grid} role="status" aria-label="Loading cars">
          {Array.from({ length: 12 }, (_, index) => <div key={index} className={styles.skeleton}><div /><span /><span /></div>)}
        </div>
      ) : carsQuery.isError && !cars.length ? (
        <div className={styles.empty} role="alert"><h2>Could not load cars</h2><p>Please try again.</p><button className="primary-button" onClick={() => void carsQuery.refetch()}>Try again</button></div>
      ) : cars.length === 0 ? (
        <div className={styles.empty}><h2>No cars found</h2><p>Try changing your search filters.</p>{hasFilters && <button className="primary-button" onClick={clearFilters}>Clear filters</button>}</div>
      ) : (
        <>
          <div className={styles.grid}>
            {cars.map((car) => <CarCard key={car.id} car={car} />)}
          </div>
          {carsQuery.isFetchNextPageError && <p className={styles.message} role="alert">Could not load more cars. Please try again.</p>}
          {carsQuery.hasNextPage && <button className={styles.loadMore} type="button" disabled={carsQuery.isFetching} onClick={() => void carsQuery.fetchNextPage()}>{carsQuery.isFetchingNextPage ? 'Loading…' : 'Load more'}</button>}
        </>
      )}
    </main>
  );
}
