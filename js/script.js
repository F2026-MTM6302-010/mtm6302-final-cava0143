// ===== START TOUGHT PROCESS - MOVIE DATA ===== //
// The list of genres shown as buttons.
// "id" is the value used inside each movie; "title" is the text shown on the page.
// As I planned under Milestone 2, I decided to collect all the data for all the movies and create the array of movies first and then work on the html because this tought process helps to understand the idea and maintain my organization

// ===== MY JS PLAN ===== //
// Movie Night Generator - script.js
// STATUS (Milestone 3): PLANNED ONLY. This file contains steps written as comments. No behaviour is implemented yet.
// COMPLETED CODE: js/movies.js (the "movies" and "genres" data).

// ===== 1. VARIABLES AND OBJECTS ===== //
// Already available from movie.js:
// - genres: array of 6 genre objects (id and title)
// - movies: array of 24 movies objects (id, title, genre, poster and description)

// To create here:
// - STORAGE_KEY: const string "mtm6302-movie-night-cava0143"
// - slectedGenre: string or null. Start as null.
// - watchedIds: array of movie id strings. Starts as []. (F4 optional)
// - currentMovie: movie object or null. The movie shown in the expanded view, so its Already Watched? button knows which movie to mark. Not saved.

// Shape of the saved data (one object stored as JSON): { selectedGenre: "Comedy", watchedIds: ["the-hangover-2009"] }


// ===== 2. SELECT DOM ELEMENTS ===== //
// Select each element once and store it in a variable:
// - genre buttons: all elements with the class "genre-btn"
// - status message: #status-message
// - generate button: #generate-btn
// - result area: #result-area
// - result poster, title and description: #result-poster, #result-title, #result-description
// - generate again button: #generate-again-btn
// - already watched button (result): #watched-btn
// - result message: #result-message
// - no movies message: #no-movies-message
// - movie grid: #movie-grid
// - details view: #details-view
// - details poster, title, genre, description: #details-poster, #details-title, #details-genre, #details-description
// - close button: #close-details-btn
// - already watched button (details): #details-watched-btn
// - details message: #details-message
// - clear button: #clear-btn
// (Use the ids that exist in index.html.)


// ===== 3. STARTUP (runs when the page loads) ===== //
// 1. Set the starting values: selectedGenre = null, watchedIds = [], currentMovie = null
// 2. Call loadSavedData(), which does:
//      a. Read the text saved under STORAGE_KEY in Local Storage
//      b. If nothing is saved, keep the starting values and stop
//      c. If something is saved, convert the text back into an object (JSON)
//      d. set selectedGenre and watchedIds from the saved object
// 3. Call showBrowseGrid() to create the 24 movie cards
// 4. Call updateGenreDisplay() to highlight the restores genre (if there's any), enable or disable the Generate button, and show the matching message
// 5. Keep the result area, the "no movies" message and the details view hidden. The last generated movie i not restored
// 6. Connect the event listeners (next section below - section 4)


// ===== 4. DOM EVENT LISTENERS ===== //
// Each line says: event on element -> function it calls
// - click on each genr button -> selectedGenre(genre name from data-genre)
// - click on Generate -> generateMovie()
// - click on Generate Again -> generateMovie() (same function, so the rule are not repeated)
// - click Already Watched? in the result -> markAsWatched(currentMovie.id)
// F4 (Optional) //
// - click inside the movie grid -> find the clicked card with .closest("movie-card"), read its data-id, then call openMovieDetails(id). One listener on the grid works for all 24 cards, even though they're not created by JS
//- click on Close -> closeMovieDetails()
//- click on Already Watched? in the details view -> markAsWatched(id read from the button's data-id, which openMovieDetails() sets)
// End of F4 (Optional) //

// - click on Clear Saved Data - > clearSavedData()


// ===== 5. FUNCTIONS: SAVING AND LOADING ===== //
// loadSavedData(): steps are listed above in section 3, step 2

// savedata()
// 1. Put selectedGenre and watchedIds in one object
// 2. Convert it to text (JSON) and store it in Local Storage under STORAGE_KEY
// Called after the genre changes and after a movie is marked as watched


// ===== 6. F1: GENRE SELECTION ===== //
// selectGenre(genre): runs when a genre button is clicked
// 1. If genre is already selectedGenre, set selectedGenre to null (deselect). Otherwise set selectedGenre to genre (replaces any previous selection)
// 2. Call updateGenreDisplay()
// 3. Call saveData()

// updateGenreDisplay(): shows the genre state on the page
// 1. Set aria-pressed to "true" on the button of selectedGenre and "false" on the others (the CSS adds the highlight and the checkmark)
// 2. If selectedGenre is null: disable Generate and show: "Select your preferred genre to get started!"
// 3. Otherwise: enable Generate and show "You can now generate a movie!"


// ===== 7. F2: MOVIE GENERATOR ===== //
// generateMovie(): runs for both Generate and Generate Again
// 1. If selectedGenre is null, stop
// 2. Make a list of movies with the selected genre whose id is not in watchedIds
// 3. If the list is empty: hide the resultl area, show "No more movies available in this genre. Try another genre!" and stop
// 4. Otherwise: hide that message, pick one movie at random from the list, store it in currentMovie and call showMovie(currentMovie)
// No saving needed

// showMovie(movie)
// 1. Fill the result poster (with alt text), title and description
// 2. Clear the result message
// 3. Show the result area (it contains Generate Again and Already Watched?)


// ===== 8. F3: MOVIE DETAILS ===== //
// showBrowseGrid()
// 1. Empty the grid
// 2. For each movie: skip it if is missing title, poster, description or genre. Otherwise create a card button (class "movie-card", data-id = movie.id) with the poster, the title and a Watched badge
// 3. Show the badge only if the movie's id is in watchedIds (F4, optional)
// 4. Add the card to the grid
// Called at startup, after marking a movie as watched, and after clearing

// openMovieDetails(movieId)
// 1. Find the movie with that id. If none is found, stop
// 2. Fill the details view: poster, title, genre and description
// 3. Save movieId in the data-id of the details Already Watched? button
//  4. Clear the details message and show the details view

// closeMovieDetails()
// 1. Hide the details view and return focus to the grid
//  The same movie can be opened again


// ===== 9. F4: ALREADY WATCHED (OPTIONAL) ===== //
// 1. If movieId is no in watchedIds yet, add it (no duplicates, no error)
// 2. Call saveData() and showBrowseGrid() - the card gets Watched badge
// 3. Show "Movie removed from list!" in the details message if the details view is open, otherwise in the result message. Generate Again stays available in the result area; the details view has no Generate Again.
//  The movie is now excluded from generateMovie()


// ===== 10. CLEAR SAVED DATA ===== //
// clearSavedData()
// 1. Ask for confirmation with confirm(). If the user cancels, stop
// 2. If confirmed: remove STORAGE_KEY from Local Storage and set selectedGenre to null, watchedIds to [] and currentMovie to null
// 3. Hide the result area and the details view, then call showbroseGrid() and updateGenreDisplay()
// 4. Show "Your saved information has been cleared!" in the status message
// 5. Do not call saveData(), so the cleared state stays after a refresh


// There's no API used. The client's brief says the app will not use an API.


// ==================================================== //


// ===== JS CODE ===== //
const genres = [
  { id: "Comedy", title: "Comedy" },
  { id: "Drama", title: "Drama" },
  { id: "Animation", title: "Animation" },
  { id: "Action", title: "Action" },
  { id: "Science Fiction", title: "Sci-Fi" },
  { id: "Romance", title: "Romance" }
];

// The movie collection (24 movies, 4 per genre).
const movies = [
  // ---- Comedy ----
  {
    id: "the-hangover-2009",
    title: "The Hangover",
    genre: "Comedy",
    poster: "images/the-hangover-2009.jpg",
    description: "Three friends wake up in Las Vegas after a wild bachelor party with no memory of the night, and the groom is missing. They must retrace their steps to find him before the wedding."
  },
  {
    id: "white-chicks-2004",
    title: "White Chicks",
    genre: "Comedy",
    poster: "images/white-chicks-2004.jpg",
    description: "Two FBI agent brothers go undercover as wealthy socialite sisters to stop a kidnapping plot. Their disguises lead to one awkward situation after another."
  },
  {
    id: "happy-gilmore-2-2025",
    title: "Happy Gilmore 2",
    genre: "Comedy",
    poster: "images/happy-gilmore-2-2025.jpg",
    description: "Hot-tempered golfer Happy Gilmore comes out of retirement and returns to the course for the people he loves. Expect the same chaos on the green."
  },
  {
    id: "jumanji-welcome-to-the-jungle-2017",
    title: "Jumanji: Welcome to the Jungle",
    genre: "Comedy",
    poster: "images/jumanji-2017.jpg",
    description: "Four teenagers in detention are pulled into an old video game and become its adventurers. To get home, they have to survive the jungle and finish the game."
  },

  // ---- Drama ----
  {
    id: "five-feet-apart-2019",
    title: "Five Feet Apart",
    genre: "Drama",
    poster: "images/five-feet-apart-2019.jpg",
    description: "Two teenagers with cystic fibrosis fall in love in a hospital, but they must keep their distance to stay safe. They decide to bend the rules, one foot at a time."
  },
  {
    id: "autumn-in-new-york-2000",
    title: "Autumn in New York",
    genre: "Drama",
    poster: "images/autumn-in-new-york-2000.jpg",
    description: "A charming New York restaurateur who avoids commitment falls for a young woman who is seriously ill. Their romance changes how he sees love and time."
  },
  {
    id: "the-impossible-2012",
    title: "The Impossible",
    genre: "Drama",
    poster: "images/the-impossible-2012.jpg",
    description: "A family on holiday in Thailand is separated by the 2004 tsunami. Hurt and far apart, they fight to find each other again."
  },
  {
    id: "the-gospel-of-christmas-2026",
    title: "The Gospel of Christmas",
    genre: "Drama",
    poster: "images/the-gospel-of-christmas-2026.jpg",
    description: "A struggling pastor moves his family to a troubled New York neighbourhood. They have until Christmas to save a neglected church from closing, with the help of music."
  },

  // ---- Animation ----
  {
    id: "inside-out-2-2024",
    title: "Inside Out 2",
    genre: "Animation",
    poster: "images/inside-out-2-2024.jpg",
    description: "Riley is now a teenager, and new emotions like Anxiety arrive in her mind. Joy and the others must learn to share the control panel."
  },
  {
    id: "toy-story-5-2026",
    title: "Toy Story 5",
    genre: "Animation",
    poster: "images/toy-story-5-2026.jpg",
    description: "Woody, Buzz and Jessie face a new rival for playtime: a children's tablet named Lilypad. Toys meet tech in this new adventure."
  },
  {
    id: "coco-2017",
    title: "Coco",
    genre: "Animation",
    poster: "images/coco-2017.jpg",
    description: "Miguel dreams of becoming a musician, even though his family bans music. His journey takes him to the Land of the Dead, where he uncovers his family's secrets."
  },
  {
    id: "luca-2021",
    title: "Luca",
    genre: "Animation",
    poster: "images/luca-2021.jpg",
    description: "A young sea monster who looks human on land spends a summer on the Italian Riviera with his new best friend. Together they dream of freedom and a Vespa."
  },

  // ---- Action ----
  {
    id: "the-avengers-2012",
    title: "The Avengers",
    genre: "Action",
    poster: "images/the-avengers-2012.jpg",
    description: "When Loki threatens Earth with an alien army, Nick Fury brings together a team of super heroes. They must learn to work together to save the world."
  },
  {
    id: "street-fighter-2026",
    title: "Street Fighter",
    genre: "Action",
    poster: "images/street-fighter-2026.jpg",
    description: "In 1993, former friends Ryu and Ken are pulled back into the ring when Chun-Li recruits them for the World Warrior Tournament. They face each other and the demons of their past."
  },
  {
    id: "skyfall-2012",
    title: "007: Skyfall",
    genre: "Action",
    poster: "images/skyfall-2012.jpg",
    description: "When an attack on MI6 puts M and the agency in danger, James Bond must track down the threat. His loyalty is tested as the past comes back."
  },
  {
    id: "top-gun-maverick-2022",
    title: "Top Gun: Maverick",
    genre: "Action",
    poster: "images/top-gun-maverick-2022.jpg",
    description: "After thirty years as a test pilot, Maverick returns to train a new group of elite pilots for a dangerous mission. He must face his past to keep them safe."
  },

  // ---- Science Fiction ----
  {
    id: "interstellar-2014",
    title: "Interstellar",
    genre: "Science Fiction",
    poster: "images/interstellar-2014.jpg",
    description: "With Earth running out of resources, a former pilot joins a team travelling through a wormhole. Their mission is to find a new home for humanity."
  },
  {
    id: "the-matrix-1999",
    title: "The Matrix",
    genre: "Science Fiction",
    poster: "images/the-matrix-1999.jpg",
    description: "A hacker named Neo learns that his world is a computer simulation. He joins a group of rebels fighting the machines that control it."
  },
  {
    id: "avatar-2009",
    title: "Avatar",
    genre: "Science Fiction",
    poster: "images/avatar-2009.jpg",
    description: "A former marine takes on an alien body on the distant world of Pandora. He becomes torn between his mission and the people he comes to love."
  },
  {
    id: "back-to-the-future-1985",
    title: "Back to the Future",
    genre: "Science Fiction",
    poster: "images/back-to-the-future-1985.jpg",
    description: "Teenager Marty McFly is sent back to 1955 in a time-travelling car. He must make sure his parents fall in love, or he will never be born."
  },

  // ---- Romance ----
  {
    id: "anyone-but-you-2023",
    title: "Anyone but You",
    genre: "Romance",
    poster: "images/anyone-but-you-2023.jpg",
    description: "Bea and Ben have a great first date that ends badly. When they meet again at a wedding in Australia, they pretend to be a couple."
  },
  {
    id: "pretty-woman-1990",
    title: "Pretty Woman",
    genre: "Romance",
    poster: "images/pretty-woman-1990.jpg",
    description: "A wealthy businessman hires a woman he meets in Los Angeles to be his companion for a week. Their deal turns into an unexpected love story."
  },
  {
    id: "holidate-2020",
    title: "Holidate",
    genre: "Romance",
    poster: "images/holidate-2020.jpg",
    description: "Two people tired of being single at every holiday agree to be each other's date all year long. Their no-strings plan starts to get complicated."
  },
  {
    id: "the-notebook-2004",
    title: "The Notebook",
    genre: "Romance",
    poster: "images/the-notebook-2004.jpg",
    description: "An elderly man reads a love story from his notebook to a woman with memory loss. It tells of a young couple from different backgrounds who fall in love in the 1940s."
  }
];