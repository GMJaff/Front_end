const API_URL = "https://raw.githubusercontent.com/lomsadze123/movie-api/refs/heads/main/data.json";

let allMovies = [];
let savedMovies = JSON.parse(localStorage.getItem("savedMovies") || "{}");

function saveToStorage() {
  localStorage.setItem("savedMovies", JSON.stringify(savedMovies));
}

async function loadMovies() {
  const response = await fetch(API_URL);
  const data = await response.json();
  allMovies = data;
  showMovies(allMovies);
}

function createCard(movie) {
  const card = document.createElement("div");
  card.className = "movie-card";

  const isSaved = savedMovies[movie.title] !== undefined;

  card.innerHTML = `
    <img class="poster" src="${movie.thumbnail.regular.medium}" alt="${movie.title}" />
    <div class="card-info">
      <div class="card-meta">
        <span>${movie.year}</span>
        <span>•</span>
        <img src="assets/dot.svg" />
        <span>${movie.category}</span>
        <span>•</span>
        <span>${movie.rating}</span>
      </div>
      <div class="card-title">${movie.title}</div>
    </div>
    <button class="bookmark-btn ${isSaved ? "saved" : ""}">
      <img src="assets/nav4.svg" />
    </button>
  `;

  const bookmarkBtn = card.querySelector(".bookmark-btn");

  bookmarkBtn.addEventListener("click", function(event) {
    event.stopPropagation();

    if (savedMovies[movie.title]) {
      delete savedMovies[movie.title];
      bookmarkBtn.classList.remove("saved");
    } else {
      savedMovies[movie.title] = movie;
      bookmarkBtn.classList.add("saved");
    }

    saveToStorage();
  });

  return card;
}

function showMovies(movies) {
  const grid = document.getElementById("movieGrid");
  grid.innerHTML = "";

  for (let i = 0; i < movies.length; i++) {
    grid.appendChild(createCard(movies[i]));
  }
}

document.getElementById("searchInput").addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    const query = this.value.trim();
    const filtered = allMovies.filter(m => m.title.toLowerCase().includes(query.toLowerCase()));
    document.getElementById("pageTitle").textContent = query
      ? `Found ${filtered.length} results for "${query}"`
      : "Recommended for you";
    showMovies(query ? filtered : allMovies);
  }
});

document.getElementById("searchInput").addEventListener("input", function() {
  if (this.value.trim() === "") {
    document.getElementById("pageTitle").textContent = "Recommended for you";
    showMovies(allMovies);
  }
});

document.getElementById("showSavedBtn").addEventListener("click", function() {
  document.getElementById("pageTitle").textContent = "Bookmarked Movies";
  showMovies(Object.values(savedMovies));
});

loadMovies();
