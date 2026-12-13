# RentalCar

RentalCar is a car rental web application built with Next.js and TypeScript. It allows users to browse available cars, find a suitable vehicle using filters, view detailed information and submit a rental request.

## Features

- Home page with navigation to the car catalog.
- Car catalog with data retrieved from the backend API.
- Server-side filtering by brand, rental price and mileage range.
- Pagination with a Load more button that preserves active filters.
- Car details opened in a new browser tab, including specifications, rental conditions and features.
- Rental request form with validation and success or error notifications.
- Loading, error and empty search result states.
- Desktop layout based on the provided Figma design.

## Technologies

- Next.js (App Router), React and TypeScript
- TanStack Query (`useQuery`, `useInfiniteQuery`, `useMutation`)
- Axios
- CSS Modules
- Formik and Yup
- React Hot Toast and React Icons
- ESLint

## Getting started

Make sure Node.js 20.9 or later and npm are installed.

Clone the repository and install dependencies:

```bash
git clone https://github.com/dasha0707/rental-car.git
cd rental-car
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Select **View Catalog** to browse the cars. Choose filters and click **Search**, or use **Clear filters** to reset the search. Select **Read more** to view the car details and submit a rental request.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server after building |
| `npm run lint` | Check the code with ESLint |

## Application routes

| Route | Description |
| --- | --- |
| `/` | Home page |
| `/catalog` | Car catalog with filters and pagination |
| `/catalog/[carId]` | Car details and rental request form |

## Backend API

The application uses the [RentalCar API](https://car-rental-api.goit.study/api-docs/).

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/cars` | Retrieve cars with filters and pagination |
| GET | `/cars/filters` | Retrieve available filter options |
| GET | `/cars/{id}` | Retrieve individual car details |
| POST | `/cars/{carId}/booking-requests` | Submit a rental request |

## Project structure

```text
src/
  app/          Application routes, layouts and providers
  components/   Reusable UI components
  services/     Backend API requests
  types/        TypeScript interfaces
public/         Static design assets
```

## Author

Daria Ryzhkova — [GitHub](https://github.com/dasha0707)

Educational project for the GoIT Full Stack Developer course.

## Live Demo

https://rental-car-five-pi.vercel.app
