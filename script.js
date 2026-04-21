// ✅ TVMaze API (No key needed)
const API_URL = "https://api.tvmaze.com/shows"
const SEARCH_URL = "https://api.tvmaze.com/search/shows?q="

const form = document.getElementById('form')
const search = document.getElementById('search')
const main = document.getElementById('main')

// Load movies on start
getMovies(API_URL)

// ----------------------
// FETCH MOVIES
// ----------------------
async function getMovies(url) {
    try {
        const res = await fetch(url)
        const data = await res.json()

        // Handle normal + search format
        const shows = data.map(item => item.show || item)

        showMovies(shows)

    } catch (error) {
        console.error("ERROR:", error)
        main.innerHTML = "<h2 style='color:white'>⚠️ Failed to load movies</h2>"
    }
}

// ----------------------
// DISPLAY MOVIES
// ----------------------
function showMovies(movies) {
    main.innerHTML = ''

    movies.forEach((movie) => {

        const { id, name, image, rating, summary } = movie

        const movieEl = document.createElement('div')
        movieEl.classList.add('movie')

        movieEl.innerHTML = `
        <div class="img-container">
            <img src="${image ? image.medium : 'https://via.placeholder.com/300'}" alt="${name}">
            <div class="rating-badge">
                ${rating?.average || "N/A"}
            </div>
        </div>

        <div class="movie-info">
            <h3>${name}</h3>
        </div>

        <div class="overview">
            <h3>Overview</h3>
            ${summary || "No description available"}
        </div>

        <button class="watch-btn">+ Watchlist</button>
        `

        // ✅ Add to Watchlist button
        const watchBtn = movieEl.querySelector('.watch-btn')

        watchBtn.addEventListener('click', (e) => {
            e.stopPropagation()
            addToWatchlist(movie)
        })

        main.appendChild(movieEl)
    })
}

// ----------------------
// ADD TO WATCHLIST (FIXED)
// ----------------------
async function addToWatchlist(movie){

    console.log("Adding:", movie)

    try {
        const res = await fetch("http://127.0.0.1:5000/watchlist", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                movieId: movie.id,
                title: movie.name, // ✅ FIXED
                poster: movie.image ? movie.image.medium : "", // ✅ FIXED
                rating: movie.rating?.average || 0 // ✅ FIXED
            })
        })

        const data = await res.json()
        console.log(data)

        alert("Added to Watchlist ❤️")

    } catch (error) {
        console.error("Error:", error)
        alert("❌ Failed to add movie")
    }
}

// ----------------------
// SEARCH
// ----------------------
form.addEventListener('submit', (e) => {
    e.preventDefault()

    const searchTerm = search.value.trim()

    if (searchTerm) {
        getMovies(SEARCH_URL + searchTerm)
        search.value = ''
    } else {
        getMovies(API_URL)
    }
})