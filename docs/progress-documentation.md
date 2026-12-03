# Milestone 3 - Progress Note
**Project:** Movie Night Generator
**Developer:** Gabriela Simoes (@gabicsimoes)
**Live Site:** `https://f2026-mtm6302-010.github.io/mtm6302-final-cava0143/`

## 1. Completed work
- **HTML:** all sections are in place: header, genre buttons, status message, Generate button, result area, Browse grid, expanded movie view and Clear Saved Data.
- **CSS:** responsive layout for phone and wide screens, shared button style, selected, disabled and focus states, and the dark theme with lime green and pink accents.
- **Data:** `js/movies.js` has the 24 movies (6 genres, 4 each) with posters in `images/`.
- **JavaScript:** `js/script.js` contains the planned steps as comments only.
- **Not implemented:** no interaction works yet. Buttons do not respond, the Browse grid shows 3 sample cards, and nothing is saved.

## 2. Changes from the plan
- The movie data is in its own file (`movies.js`), because the array is long.
- Browse shows 3 sample cards in the HTML. JavaScript will build all 24 later.
- On wide screens, the Generate button and the status message stay stacked, because they belong to separate sections.
- The pseudocode adds a helper function, `updateGenreDisplay()`, so the genre rules are not repeated at startup and on click.
- The Milestone 2 plan said to exclude the last random option. The client confirmed that repeating a movie is allowed, so the plan follows the client.
- The movie data was first written inside `script.js`. After the published site returned a 404 `movies.js`, I moved it to its own file (`js/movies.js`), as the plan and the HTML already described (as I thought I did from the beginning but I didn't).

## 3. Remaining JavaScript tasks (in build order)
1. Show the Browse grid from the movies array.
2. F3: open and close the expanded view.
3. F1: select and deselect a genre.
4. F2: Generate and Generate Again.
5. Local Storage: save and restore the selected genre.
6. Clear Saved Data.
7. F4 (optional): Already Watched?, Watched badge and saving `watchedIds`.
8. Testing and fixes, using the planned tests from Milestone 2.
9. Final documentation and publishing.

## Interface states
These states cannot appear together on the normal page, so they were simulated by editing HTML attributes in the browser's Inspect tool (F12). Reloading the page returns it to normal.

| State | Screenshot (`docs/interface_states/`) | How to inspect |
|---|---|---|
| Initial | `state_1-initial.png` | Open the page. |
| Genre selected | `state_2-genre-selected.png` | Set `aria-pressed="true"` on a genre button and remove `disabled` from Generate. |
| Movie generated | `state_3-movie-generated.png` | Remove `hidden` from `#result-area`. |
| No more movies | `state_4-no-movies.png` | Remove `hidden` from `#no-movies-message`. |
| Watched badge | `state_5-watched-badge.png` | Remove `hidden` from a `.watched-badge`. |
| Expanded view | `state_6-details-view.png` | Remove `hidden` from `#details-view`. |

## Known issues and checks
- **Known issues:** no interaction works, Generate stays disabled, only 3 sample cards show, and hidden states are visible only through Inspect.
- **Checks performed:** layout at phone and wide widths with no sideways scrolling; Tab reaches all buttons and cards with a visible focus; images have alt text; no console errors; styles, fonts, images and scripts load on the published site.

## Client communication
- 11/26/26: the client approved the wireframes in class (see the Milestone 2 communication log).
- 12/02/26 at 10:43 PM: sent the client the link to the published prototype and asked for feedback. No response so far.