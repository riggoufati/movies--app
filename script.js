const API_KEY = '7b7b2dd0';

async function getMovies() {
  const movies = ['Batman', 'Avengers', 'Inception', 
                  'Spider-Man', 'Joker', 'Titanic',
                  'Matrix', 'Thor', 'Iron Man', 'Interstellar'];

  const results = await Promise.all(
    movies.map(title =>
      fetch(`https://www.omdbapi.com/?t=${encodeURIComponent(title)}&apikey=${API_KEY}`)
      .then(res => res.json())
    )
  );

  displayMovies(results.filter(m => m.Response === 'True'));
}

function displayMovies(movies) {
  const container = document.getElementById('movies-container');
  container.innerHTML = '';

  movies.forEach(movie => {
    const card = document.createElement('div');
    card.classList.add('movie-card');
    card.innerHTML = `
      <img src="${movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/180x270?text=No+Image'}" alt="${movie.Title}">
      <div class="movie-info">
        <h3>${movie.Title}</h3>
        <p class="note">⭐ ${movie.imdbRating}</p>
        <p>${movie.Year}</p>
      </div>
    `;
    container.appendChild(card);
  });
}

document.getElementById('search').addEventListener('input', async function() {
  const query = this.value;
  if (query.length > 2) {
    const response = await fetch(`https://www.omdbapi.com/?s=${encodeURIComponent(query)}&apikey=${API_KEY}`);
    const data = await response.json();
    if (data.Search) displayMovies(data.Search);
  } else {
    getMovies();
  }
});

getMovies();