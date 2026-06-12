# CRUD App - React + Redux

A React application with Redux state management displaying products from FakeStore API.

## Project Structure

```
src/
├── main.jsx                 # App entry point
├── App.jsx                  # Root component
├── store.js                 # Redux store configuration
├── styles.css               # Global styles
├── data.json                # Downloaded API data (static)
└── features/data/
    ├── dataSlice.js         # Redux slice for data management
    ├── DataList.jsx         # Product list component
    └── DataItem.jsx         # Individual product component
```

## Features

- ✅ Redux Toolkit for state management
- ✅ Search/filter functionality
- ✅ Static data loaded from `data.json`
- ✅ Responsive grid layout
- ✅ Product details display (price, rating, category)

## Setup & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Data Source

Product data is fetched from `https://fakestoreapi.com/products` and stored in `src/data.json`.

## Technology Stack

- React 18
- Redux Toolkit
- Vite
- CSS3
