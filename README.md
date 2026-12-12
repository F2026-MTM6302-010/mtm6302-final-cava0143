# mtm6302-final-cava0143
Repository for the Final Project of JS Course

# Movie Night Generator

A responsive, cinema-inspired web application designed to help users quickly decide what to watch by recommending random movies based on their preferred genre, complete with local browsing and watched-history tracking.

## Project Roles
* **Developer:** Gabriela Simoes (`@gabicsimoes`)
* **Client:** Sam Tyrie
* **Course:** 26F_MTM6302_010 Web Development with JavaScript

## Project Overview

Movie Night Generator helps people who can't decide what to watch. Pick a genre and get a random movie recommendation with its poster, title and description, or browse the full collection and open any movie for more details. This is the project I built as a **developer** for client Sam Tyrie. It is separate from *Moments of Joy*, the idea I submitted as a **client**, which another student is building.

**Live site:** https://f2026-mtm6302-010.github.io/mtm6302-final-cava0143/ 

## Features

- **Genre selection:** choose one of 6 genres; click it again to deselect.
- **Movie generator:** Generate and Generate Again pick a random movie from the selected genre.
- **Movie details:** browse 24 movie cards and open any one in an expanded view.
- **Already Watched:** mark movies as watched. They get a "Watched" badge and are no longer picked by the generator.
- **Clear Saved Data:** resets the saved genre and watched list after a confirmation.

## How to use

1. Select a genre, then click **Generate**.
2. Click **Generate Again** for another movie, or **Already Watched?** to remove it from future picks.
3. Click any card in the Browse section to see its details. Close it with the Close button or the Esc key.
4. Use **Clear Saved Data** to start over.

## Data sources

The 24 movies (6 genres, 4 each) are written by me in `js/movies.js`. Titles and genres use IMDb as a reference, and descriptions are my own short summaries. Poster images are saved in `images/` and were found through Google Images. No API is used.

## Local Storage

Key: `mtm6302-movie-night-cava0143`. It saves the selected genre and the list of watched movie ids as JSON. Both are restored when the page loads. Clear Saved Data removes only this key. The key is project-specific because GitHub Pages projects under the same account share one Local Storage.

## Known limitations

- Generate Again can show the same movie twice in a row (the client confirmed this is fine).
- The "No more movies available" message appears after clicking Generate, not when the genre is selected.
- The last generated movie is not remembered after a refresh.
- No genre filter in Browse, and the reset confirmation uses the browser's built-in dialog.

## Technical summary

| Concept | Where it is used |
|---|---|
| Variables | `script.js`: `STORAGE_KEY` (const), `selectedGenre`, `watchedIds`, `currentMovie` (let) |
| Objects | `movies.js`: `movies` (array of 24 movie objects) and `genres`; the saved data is one object `{ selectedGenre, watchedIds }` |
| Functions | `selectGenre()`, `updateGenreDisplay()`, `generateMovie()` (shared by Generate and Generate Again), `showMovie()`, `showBrowseGrid()`, `openMovieDetails()`, `closeMovieDetails()`, `markAsWatched()`, `saveData()`, `loadSavedData()`, `clearSavedData()` |
| Logic | `selectGenre()` (select or deselect), `generateMovie()` (filter unwatched movies of the genre, handle an empty list), `markAsWatched()` (no duplicates), `clearSavedData()` (only if confirmed), `loadSavedData()` (check before parsing) |
| DOM updates | `updateGenreDisplay()` (`aria-pressed`, `disabled`, status text), `showMovie()`, `showBrowseGrid()` (creates the cards), `hidden` attribute on the result, details and messages |
| DOM events | `addEventListener` for genre buttons, Generate, Generate Again, Already Watched?, the movie grid (one listener using `closest`), Close, Clear Saved Data, and the Esc key |
| Local Storage | `saveData()` (`setItem` + `JSON.stringify`), `loadSavedData()` (`getItem` + `JSON.parse` in `try/catch`), `clearSavedData()` (`removeItem`); the page restores genre and badges on startup |

## Credits

- Fonts: Montserrat (Google Fonts).
- Movie information: IMDb (reference only).
- Poster images: found through Google Images. They belong to their respective studios and distributors and are used here for educational purposes only.
- Developer: Gabriela Simoes. Client: Sam Tyrie.

## Documentation (`docs/`)
* [Client Project Brief (Milestone 1)](./docs/mtm6302-milestone-1-tyri0004.pdf)
* [Application Plan and Architecture (Milestone 2)](./docs/mtm6302-milestone-2-cava0143.pdf)
* [Low-Fidelity Wireframes - Desktop](wireframes/lo-fi_desktop-overview.png)
* [Low-Fidelity Wireframes - Phone (Button Disabled)](wireframes/lo-fi_phone_btn-disabled.png)
* [Low-Fidelity Wireframes - Phone (Button Abled)](wireframes/lo-fi_phone_btn-able.png)
* [Testing Record](docs/testing-results_movie-generator.pdf)
* [Milestone 3 Progress Note](docs/progress-documentation.md)

### Interface States (`docs/interface_states/`)
These screenshots were taken during Milestone 3, before the JavaScript was written, by editing HTML attributes (such as `hidden`, `disabled` and `aria-pressed`) in the browser's Inspect tool. The final application now switches between these states on its own.
* [State 1 - Initial](docs/interface_states/state_1-initial.png)
* [State 2 - Genre Selected](docs/interface_states/state_2-genre-selected.png)
* [State 3 - Movie Generated](docs/interface_states/state_3-movie-generated.png)
* [State 4 - No Movies](docs/interface_states/state_4-no-movies.png)
* [State 5 - Watched Badge](docs/interface_states/state_5-watched-badge.png)
* [State 6 - Details View](docs/interface_states/state_6-details-view.png)

## Communication Log (`docs/`)
I'll keep updating and saving this PDF as we exchange new messages and updates. I exported it as a PDF so you can easily view it, just keep in mind it's a work in progress since I've been developing it since Milestone 2.
* [PDF](docs/communication-log_mtm6302-final-cava0143.pdf)
* [.md](docs/communication-log_mtm6302-final-cava0143.md)

## Reflection

**Communication.** As the developer, I contacted Sam, confirmed my understanding of her idea, and asked clarification questions about the poster images, the optional F4, the Watched badge and Generate Again. Her answers are in my communication log, and I kept her updated with the published prototype and the working app. As the client, I answered my developer Victoria's questions about my Moments of Joy brief (the word limit, deleting several entries and the random memory feature). When she shared her finished app, I gave her my feedback and congratulated her on her work.

**Decision and challenge.** F4 was planned as an optional enhancement, but it turned out to be much easier than I expected, so I built it as it is part of the final app. The bug found in test T19 (the "No more movies" message staying on screen after changing genre) made me nervous about breaking what already worked, but the fix was only two lines. Splitting the work into small steps, and testing each one before moving on, made the project manageable and let me work calmly.

**What I learned.** Understanding the concepts before I started coding gave me confidence and helped me ask better questions once I began. Working with a client taught me to organize my process and to focus on delivering what the other person imagined instead of my own idea. It was great practice for professional work.