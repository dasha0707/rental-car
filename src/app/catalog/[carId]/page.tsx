import type { Metadata } from 'next';
import CarDetails from '@/components/CarDetails/CarDetails';

export const metadata: Metadata = {
  title: 'Car details',
  description: 'View car specifications, rental conditions and send a booking request.',
};

export default async function CarDetailsPage({ params }: { params: Promise<{ carId: string }> }) {
  const { carId } = await params;
  return <CarDetails carId={carId} />;
}
