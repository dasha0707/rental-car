import axios from 'axios';
import type { BookingRequest, BookingResponse, Car, CarFilters, CarsResponse, FilterOptions } from '@/types/car';

const api = axios.create({
  baseURL: 'https://car-rental-api.goit.study',
  timeout: 15000,
});

export const PER_PAGE = 12;

export async function fetchCars(filters: CarFilters, page: number, signal?: AbortSignal): Promise<CarsResponse> {
  const { data } = await api.get<CarsResponse>('/cars', {
    params: { ...filters, page, perPage: PER_PAGE },
    signal,
  });
  return data;
}

export async function fetchFilterOptions(signal?: AbortSignal): Promise<FilterOptions> {
  const { data } = await api.get<FilterOptions>('/cars/filters', { signal });
  return data;
}

export async function fetchCar(id: string, signal?: AbortSignal): Promise<Car> {
  const { data } = await api.get<Car>(`/cars/${encodeURIComponent(id)}`, { signal });
  return data;
}

export async function createBooking(carId: string, values: BookingRequest): Promise<BookingResponse> {
  const { data } = await api.post<BookingResponse>(`/cars/${encodeURIComponent(carId)}/booking-requests`, values);
  return data;
}
