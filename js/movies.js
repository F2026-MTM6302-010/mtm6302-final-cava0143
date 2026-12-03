// ===== START TOUGHT PROCESS - MOVIE DATA ===== //
// The list of genres shown as buttons.
// "id" is the value used inside each movie; "title" is the text shown on the page.
// As I planned under Milestone 2, I decided to collect all the data for all the movies and create the array of movies first and then work on the html because this tought process helps to understand the idea and maintain my organization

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