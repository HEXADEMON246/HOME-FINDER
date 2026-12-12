# HomeFinder

A modern real estate frontend application for discovering homes, apartments, and properties across Nigeria.

## Features

- **Home page** with hero search, property categories, featured listings, how-it-works, and CTA
- **Properties page** with filters (location, purpose, type) and search
- **Property detail** pages
- **About** and **Contact** pages
- Responsive design with mobile navigation
- Clean file-type based project structure

## Tech Stack

- React 19 + Vite
- React Router DOM
- Lucide React & React Icons
- CSS (custom properties / design tokens)

## Project Structure (Grouped by File Type)

```
src/
├── components/          # Reusable UI components
│   ├── common/          # PropertyCard, SearchForm, SectionHeader
│   ├── home/            # Hero, Categories, Featured, HowItWorks, WhyChoose, CTA
│   └── layout/          # Navbar, Footer
├── hooks/               # Custom hooks (useProperties)
├── layouts/             # MainLayout
├── pages/               # Route pages (Home, Properties, About, Contact, etc.)
├── routes/              # AppRoutes
└── utils/               # data.js, format.js
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Scripts

- `npm run dev` — start development server
- `npm run build` — production build
- `npm run preview` — preview production build

## Notes

This is a frontend-only demo using mock property data. Connect a real API or CMS for production use.
