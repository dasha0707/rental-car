'use client';

import { useMutation } from '@tanstack/react-query';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import toast from 'react-hot-toast';
import { createBooking } from '@/services/carService';
import type { BookingRequest } from '@/types/car';
import styles from './BookingForm.module.css';

const initialValues: BookingRequest = { name: '', email: '', comment: '' };
const validationSchema = Yup.object({
  name: Yup.string().trim().required('Name is required'),
  email: Yup.string().trim().email('Enter a valid email address').required('Email is required'),
  comment: Yup.string().trim(),
});

export default function BookingForm({ carId }: { carId: string }) {
  const booking = useMutation({
    mutationFn: (values: BookingRequest) => createBooking(carId, values),
    retry: false,
  });

  return (
    <section className={styles.booking} aria-labelledby="booking-title">
      <h2 id="booking-title">Book your car now</h2>
      <p className={styles.subtitle}>Stay connected! We are always ready to help you.</p>
      <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={async (values, { resetForm }) => {
        try {
          const response = await booking.mutateAsync({
            name: values.name.trim(),
            email: values.email.trim(),
            comment: values.comment.trim(),
          });
          toast.success(response.message || 'Booking request sent successfully!');
          resetForm();
        } catch {
          toast.error('Could not send booking request. Please try again.');
        }
      }}>
        {({ errors, touched, isSubmitting }) => (
          <Form className={styles.form} noValidate>
            <div className={styles.fields}>
              <div>
                <Field name="name" placeholder="Name*" aria-label="Name" autoComplete="name" required aria-invalid={Boolean(touched.name && errors.name)} aria-describedby={touched.name && errors.name ? 'name-error' : undefined} />
                <ErrorMessage name="name">{message => <p id="name-error" className={styles.error} role="alert">{message}</p>}</ErrorMessage>
              </div>
              <div>
                <Field name="email" type="email" placeholder="Email*" aria-label="Email" autoComplete="email" required aria-invalid={Boolean(touched.email && errors.email)} aria-describedby={touched.email && errors.email ? 'email-error' : undefined} />
                <ErrorMessage name="email">{message => <p id="email-error" className={styles.error} role="alert">{message}</p>}</ErrorMessage>
              </div>
              <div>
                <Field as="textarea" name="comment" placeholder="Comment" aria-label="Comment" rows={3} />
              </div>
            </div>
            <button type="submit" className="primary-button" disabled={isSubmitting || booking.isPending}>{isSubmitting || booking.isPending ? 'Sending…' : 'Send'}</button>
          </Form>
        )}
      </Formik>
    </section>
  );
}
