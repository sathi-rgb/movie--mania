const container = document.getElementById("watchlist-container")

async function loadWatchlist(){
    try {
        const res = await fetch("http://localhost:5000/watchlist") // ✅ FIXED URL
        const watchlist = await res.json()

        console.log("Watchlist data:", watchlist) // ✅ DEBUG

        container.innerHTML = ""

        if (!watchlist || watchlist.length === 0) {
            container.innerHTML =
            "<h2 style='color:white;'>No movies in watchlist 😢</h2>"
            return
        }

        watchlist.forEach(movie => {

            const movieEl = document.createElement("div")
            movieEl.classList.add("movie")

            movieEl.innerHTML = `
            <img src="${movie.poster || 'https://via.placeholder.com/300'}">

            <div class="movie-info">
                <h3>${movie.title || "No Title"}</h3>
            </div>

            <button class="remove-btn">❌ Remove</button>
            `

            movieEl.querySelector(".remove-btn").addEventListener("click", () => {
                removeFromWatchlist(movie._id)
            })

            container.appendChild(movieEl)
        })

    } catch (error) {
        console.error("❌ Error loading watchlist:", error)

        container.innerHTML = `
        <h2 style="color:red;">
            Failed to load watchlist ⚠️
        </h2>
        `
    }
}

// ----------------------
// REMOVE MOVIE
// ----------------------
async function removeFromWatchlist(id){
    try {
        await fetch(`http://localhost:5000/watchlist/${id}`, {
            method: "DELETE"
        })

        loadWatchlist()

    } catch (error){
        console.error("❌ Delete error:", error)
    }
}

// ----------------------
// LOAD ON START
// ----------------------
loadWatchlist()