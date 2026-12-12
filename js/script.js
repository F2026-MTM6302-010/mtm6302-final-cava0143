// ===== MY JS PLAN ===== //
// Movie Night Generator - script.js
// STATUS (Final): all the behaviour planned below is implemented in the "JS CODE" section at the bottom of this file.
// The "movies" and "genres" data are in js/movies.js.

// ===== 1. VARIABLES AND OBJECTS ===== //
// Already available from movies.js:
// - genres: array of 6 genre objects (id and title)
// - movies: array of 24 movies objects (id, title, genre, poster and description)

// To create here:
// - STORAGE_KEY: const string "mtm6302-movie-night-cava0143"
// - selectedGenre: string or null. Start as null.
// - watchedIds: array of movie id strings. Starts as []. (F4 optional)
// - currentMovie: movie object or null. The movie shown in the result area after clicking Generate. Starts as null. Not saved.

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
// - click on each genre button -> selectGenre(genre name from data-genre)
// - click on Generate -> generateMovie()
// - click on Generate Again -> generateMovie() (same function, so the rule are not repeated)
// - click inside the movie grid -> find the clicked card with .closest(".movie-card"), read its data-id, then call openMovieDetails(id). One listener on the grid works for all 24 cards, even though they're created by JS
//- click on Close -> closeMovieDetails()
// - keydown on the document -> if the key is Escape and the details view is open, call closeMovieDetails()
// - click on Clear Saved Data - > clearSavedData()
// F4 (Optional) //
// - click Already Watched? in the result -> markAsWatched(currentMovie.id)
//- click on Already Watched? in the details view -> markAsWatched(id read from the button's data-id, which openMovieDetails() sets)
// End of F4 (Optional) //


// ===== 5. FUNCTIONS: SAVING AND LOADING ===== //
// loadSavedData(): steps are listed above in section 3, step 2

// saveData()
// 1. Put selectedGenre and watchedIds in one object
// 2. Convert it to text (JSON) and store it in Local Storage under STORAGE_KEY
// Called after the genre changes and after a movie is marked as watched


// ===== 6. F1: GENRE SELECTION ===== //
// selectGenre(genre): runs when a genre button is clicked
// 1. If genre is already selectedGenre, set selectedGenre to null (deselect). Otherwise set selectedGenre to genre (replaces any previous selection)
// 2. Hide the result area and the "no movies" message, because they belong to the previous genre
// 3. Call updateGenreDisplay()
// 4. Call saveData()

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
// markAsWatched(movieId)
// 1. If movieId is not in watchedIds yet, add it (no duplicates, no error)
// 2. Call saveData() and showBrowseGrid() - the card gets Watched badge
// 3. Show "Movie removed from list!" in the details message if the details view is open, otherwise in the result message. Generate Again stays available in the result area; the details view has no Generate Again.
//  The movie is now excluded from generateMovie()


// ===== 10. CLEAR SAVED DATA ===== //
// clearSavedData()
// 1. Ask for confirmation with confirm(). If the user cancels, stop
// 2. If confirmed: remove STORAGE_KEY from Local Storage and set selectedGenre to null, watchedIds to [] and currentMovie to null
// 3. Hide the result area and the details view, then call showBrowseGrid() and updateGenreDisplay()
// 4. Show "Your saved information has been cleared!" in the status message
// 5. Do not call saveData(), so the cleared state stays after a refresh


// There's no API used. The client's brief says the app will not use an API.


// ==================================================== //

// ===== JS CODE ===== //
// ===== BLOCK 1 - VARIABLES AND OBJECTS ===== //
// I'm using const because the key of local storage never changes, and it's unique in my project, to avoid mix things up with another data
const STORAGE_KEY = "mtm6302-movie-night-cava0143";

// also i'm using let for state variable because the value changes while the app is running
let selectedGenre = null;   // choosen genre (null if none was chosen)
let watchedIds = [];        // already watched movies ids (F4)
let currentMovie = null;    // generated movie that shows as a result but it's not save 

// ===== BLOCK 2 - SELECT DOM ELEMENTS ===== //
// saving eash element in one variable. this is a way to do not search in the page everytime that I need/want to use the element
const genreButtons = document.querySelectorAll(".genre-btn"); // all genre btns
const statusMessage = document.querySelector("#status-message");
const generateBtn = document.querySelector("#generate-btn");

const resultArea = document.querySelector("#result-area");
const resultPoster = document.querySelector("#result-poster");
const resultTitle = document.querySelector("#result-title");
const resultDescription = document.querySelector("#result-description");
const generateAgainBtn = document.querySelector("#generate-again-btn");
const watchedBtn = document.querySelector("#watched-btn");
const resultMessage = document.querySelector("#result-message");
const noMoviesMessage = document.querySelector("#no-movies-message");

const movieGrid = document.querySelector("#movie-grid");

const detailsView = document.querySelector("#details-view");
const detailsPoster = document.querySelector("#details-poster");
const detailsTitle = document.querySelector("#details-title");
const detailsGenre = document.querySelector("#details-genre");
const detailsDescription = document.querySelector("#details-description");
const closeDetailsBtn = document.querySelector("#close-details-btn");
const detailsWatchedBtn = document.querySelector("#details-watched-btn");
const detailsMessage = document.querySelector("#details-message");

const clearBtn = document.querySelector("#clear-btn");

// ===== BLOCK 3 - FUNCTIONS: SAVING AND LOADING ===== //
// to read what was saved and restore the state when the page opens
function loadSavedData() {
  const savedText = localStorage.getItem(STORAGE_KEY);

    // first, check if there's anything saved (but as a first visit there's nothing which is null) so I stop here and keep the initial values
  if (savedText === null) {
    return;
  }

   // try/catch: if the saved text is broken, the JSON.parse says error
  // and using the try/catch the page doens't freeze, and goes back with the initial values
  try {
    const savedData = JSON.parse(savedText); // trasnform the text back into an object
    // the "|| null" and "|| []" uses initial value if the field doesn't exists in what was saved
    selectedGenre = savedData.selectedGenre || null;
    watchedIds = savedData.watchedIds || [];
  } catch (error) {
    selectedGenre = null;
    watchedIds = [];
  }
}

// Save the current state and it's called whenever the genre or watched lists change
function saveData() {
  // join both values in one single object and like this i can just use just one key
  const dataToSave = {
    selectedGenre: selectedGenre,
    watchedIds: watchedIds
  };
  // Local Storage it's just to save the text, and then convert the object into JSON.stringify
  localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
}

// ===== BLOCK 3 - F1 AND F2 ===== //
// ===== F1: GENRE SELECTION ===== //
// runs when the user click in the genre btn
function selectGenre(genre) {
  // if the user clicked in a genre that was already selected, its unselected wich is null. If not, the new genre replaces the oldest one, so it keeps just the current selected
  if (genre === selectedGenre) {
    selectedGenre = null;
  } else {
    selectedGenre = genre;
  }

  // hides the previous movie and the "no more movies" message, because they belong to the old genre and would not match the new selection
  resultArea.hidden = true;
  noMoviesMessage.hidden = true;

  updateGenreDisplay(); // updates the screen
  saveData();           // save the choice
}

// Show on the screen which genre is selected
// This is to be used when it is clicked and also in the open of the page without repeating the code
function updateGenreDisplay() {
  // Goes to all the btns, and the choosen genre turns "true" and the other ones turns "false"
  // CSS uses aria-pressed to paint as pink and put the checkmark
  genreButtons.forEach(function (button) {
    if (button.dataset.genre === selectedGenre) {
      button.setAttribute("aria-pressed", "true");
    } else {
      button.setAttribute("aria-pressed", "false");
    }
  });

  // No genre: btn generate unactivated | with genre: btn generate activated
  if (selectedGenre === null) {
    generateBtn.disabled = true;
    statusMessage.textContent = "Select your preferred genre to get started!";
  } else {
    generateBtn.disabled = false;
    statusMessage.textContent = "You can now generate a movie!";
  }
}

// ===== F2: MOVIE GENERATOR ===== //
// It's used for the both btns Generate and Generate Again to do not repeat the code
function generateMovie() {
  // just to be safe if there's no genre it doesn't draw anything
  if (selectedGenre === null) {
    return;
  }

  // filter a new list just with the movies of the chosen genre
  // and which ones it's is not yet in the watched list
  const availableMovies = movies.filter(function (movie) {
    return movie.genre === selectedGenre && !watchedIds.includes(movie.id);
  });

  // if the list is empty, there's nothing to draw, just show the message and stops
  if (availableMovies.length === 0) {
    resultArea.hidden = true;
    noMoviesMessage.hidden = false;
    return;
  }

    noMoviesMessage.hidden = true;

  // Math.random() gives a num between 0 and 1 and it multiplies for the lenght of the list
  // and round down (Math.floor) to get a valid position
  const randomIndex = Math.floor(Math.random() * availableMovies.length);
  currentMovie = availableMovies[randomIndex];

  showMovie(currentMovie);
}

// fill the area with the data of the drawed movie
function showMovie(movie) {
  resultPoster.src = movie.poster;
  resultPoster.alt = "Poster of " + movie.title; // alt text for accessibility purposes
  resultTitle.textContent = movie.title;
  resultDescription.textContent = movie.description;
  resultMessage.hidden = true;  // the "removed" message disappear from the previous draw
  resultArea.hidden = false;    // show the result area
}

// ===== BLOCK 4 - F3, F4 AND CLEAN ===== //
// ===== F3: MOVIE DETAILS ===== //
// Creates all the 24 movie cards from the movies array
function showBrowseGrid() {
  movieGrid.innerHTML = ""; // empties the grid and takes off the three cards that I created as example and avoid to duplicate them

  movies.forEach(function (movie) {
    // to avoid show movie with missing information
    if (!movie.title || !movie.poster || !movie.description || !movie.genre) {
      return; // skip this movie and goes to the next 
    }

    // I am creating the card as a btn to works on the keyboard for tab and enter wihout extra code
    const card = document.createElement("button");
    card.type = "button";
    card.className = "movie-card";
    card.dataset.id = movie.id; // to save the id to know for which movie it'll clicked

    // Set the HTML with the cards with movie data
    card.innerHTML = `
      <img src="${movie.poster}" alt="Poster of ${movie.title}">
      <span class="movie-title">${movie.title}</span>
      <span class="watched-badge" hidden>&#10003; Watched</span>
    `;

    // Just show the "Watched" badge if the movie is under watched list (F4)
    if (watchedIds.includes(movie.id)) {
      card.querySelector(".watched-badge").hidden = false;
    }

    movieGrid.append(card); // put the card in the grid
  });
}

// This is to open the expanded view of the movie
function openMovieDetails(movieId) {
  // find in the array the 1st movie with this id
  const movie = movies.find(function (item) {
    return item.id === movieId;
  });

  // if it wasn't find it, stops to avoid error
  if (!movie) {
    return;
  }

  detailsPoster.src = movie.poster;
  detailsPoster.alt = "Poster of " + movie.title;
  detailsTitle.textContent = movie.title;
  detailsGenre.textContent = "Genre: " + movie.genre;
  detailsDescription.textContent = movie.description;

    // stores the id in the "Already Watched?" btn so it knows which movie to mark
  detailsWatchedBtn.dataset.id = movie.id;

  detailsMessage.hidden = true;  // clears the message from a previous opening
  detailsView.hidden = false;    // show the window
  closeDetailsBtn.focus();       // guides the keyboard focus to the Close button
}

// Closes the extended vision
function closeMovieDetails() {
  detailsView.hidden = true;

  // I return the focus to the card that was open, so that keyboard users don’t lose their place.
  // The id  of the opened movie was saved in the expanded vision btn
  const openedCard = movieGrid.querySelector('[data-id="' + detailsWatchedBtn.dataset.id + '"]');
  if (openedCard) {
    openedCard.focus();
  }
}

// ===== F4: ALREADY WATCHED ===== //
function markAsWatched(movieId) {
  // it's just add if the movie is not in the list, to do not repeat a movie or an error
  if (!watchedIds.includes(movieId)) {
    watchedIds.push(movieId);
  }

  saveData();       // save the updated list
  showBrowseGrid(); // redesign the grid so the card can earn the "Watched" badge

    // The message appears where the user is: in the details window (if it is open) or in the results area.
  if (!detailsView.hidden) {
    detailsMessage.textContent = "Movie removed from list!";
    detailsMessage.hidden = false;
  } else {
    resultMessage.textContent = "Movie removed from list!";
    resultMessage.hidden = false;
  }
}

// ===== CLEAR SAVED DATA ===== //
function clearSavedData() {
  // confirms and opens a box with ok or cancel. It returns "true" (ok) or "false" (cancel)
  const confirmed = confirm("Do you want to clear your saved information?");

  // If the user canceled, nothing changes
  if (!confirmed) {
    return;
  }

  // removeItem deletes just my key, I don't use the localStorage.clear(), because this could cause a situation to delete other projects data
  localStorage.removeItem(STORAGE_KEY);

  // back to the initial values of the variables
  selectedGenre = null;
  watchedIds = [];
  currentMovie = null;

  // I hide what depends on the old data
  resultArea.hidden = true;
  noMoviesMessage.hidden = true;
  detailsView.hidden = true;

    showBrowseGrid(); // remove all the Watched badges
    updateGenreDisplay();  // removes the highlighted genre and unactivated the Generate btn

    // this message is to come after the updateGenreDisplay, if not, it'll be the initial message
  statusMessage.textContent = "Your saved information has been cleared!";

    // I do not call saveData() here, so that the clean state persists after the page is refreshed.
}

// ===== BLOCK 5 - EVENTS AND BEGINNING OF THE APP ===== //
// ===== DOM EVENT LISTENERS ===== //
// Using the addEventListener as required in the assignment

// It's one listener for each genre btn. The genre name is the one who is in the data-genre
genreButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    selectGenre(button.dataset.genre);
  });
});

// Generate and Generate Again calls the same funtion
generateBtn.addEventListener("click", generateMovie);
generateAgainBtn.addEventListener("click", generateMovie);

// Already Watched? result area that marks the drawed movie
watchedBtn.addEventListener("click", function () {
  markAsWatched(currentMovie.id);
});

// A single listener on the grid it works for all 24 cards, even though they were created via JS. `closest` is to find the card that was clicked (the click could have been on the image or the title)
movieGrid.addEventListener("click", function (event) {
  const card = event.target.closest(".movie-card");
  if (card) {
    openMovieDetails(card.dataset.id);
  }
});

closeDetailsBtn.addEventListener("click", closeMovieDetails);

// Already Watched? detail window: the saved id in the btn when its open
detailsWatchedBtn.addEventListener("click", function () {
  markAsWatched(detailsWatchedBtn.dataset.id);
});

// Esc on the keyboard closes the detail window (for accessibility purposes)
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && !detailsView.hidden) {
    closeMovieDetails();
  }
});

clearBtn.addEventListener("click", clearSavedData);

// ===== STARTUP (runs when the page loads) ===== //
// Thoughts: 1st I will restore all the saved data, then I design the screen with them
loadSavedData(); // 1. reads what was saved
showBrowseGrid(); // 2. creates all the 24 cards with the whatced badge
updateGenreDisplay(); // 3. highlights the restored genre and adjust the generate btn
// The results area, the "no movies" message, and the details are already hidden within the HTML from the start.