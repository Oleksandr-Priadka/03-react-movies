# React Movies

Movie search app. Type a title, browse the posters and open a movie to see its details.

**[Live demo](https://03-react-movies-tine-x-lab.vercel.app)**

## Features

- Search movies by title through the TMDB API
- Grid of posters with the year and rating, more results with the “Load more” button
- Modal window with the overview, release date and rating
- An old answer never replaces a newer search
- The modal closes with the button, a click outside or the Esc key
- Loading indicator, error message and notifications for empty results

## Tech stack

- **Language:** TypeScript
- **UI:** React 19, CSS Modules
- **Data:** Axios, [TMDB API](https://www.themoviedb.org/)
- **Notifications:** react-hot-toast
- **Build tool:** Vite

## Run locally

1. Clone the repository and install the packages:

   ```bash
   git clone https://github.com/Oleksandr-Priadka/03-react-movies.git
   cd 03-react-movies
   npm install
   ```

2. Create a `.env` file with your TMDB API read access token:

   ```env
   VITE_TMDB_TOKEN=your_token
   ```

3. Start the app:

   ```bash
   npm run dev
   ```

## Author

Oleksandr Priadka: [GitHub](https://github.com/Oleksandr-Priadka) · [LinkedIn](https://www.linkedin.com/in/oleksandr-priadka/)
