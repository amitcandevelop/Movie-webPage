// const API_KEY = "608a124a7956fd2050ab34f827686eff"; 

const APILINK = `https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=${"608a124a7956fd2050ab34f827686eff"}&page=1`;
const IMG_PATH = 'https://image.tmdb.org/t/p/w1280';
const SEARCHAPI = `https://api.themoviedb.org/3/search/movie?api_key=${"608a124a7956fd2050ab34f827686eff"}&query=`;

const main = document.getElementById('section');
const form = document.getElementById('form');
const search = document.getElementById('query');


// Load Movies
function returnMovies(url) {
    fetch(url)
        .then(res => res.json())
        .then(data => {
            main.innerHTML = "";

            data.results.forEach(element => {
                const div = document.createElement('div');
                div.classList.add('card');

                div.innerHTML = `
                    <img class="thumbnail" src="${
                        element.poster_path 
                        ? IMG_PATH + element.poster_path 
                        : "https://via.placeholder.com/300x450?text=No+Image"
                    }">
                    <h3>${element.title}</h3>
                    <span class="rating">${element.vote_average}</span>
                `;

                //  Click → Show Trailer
                div.addEventListener("click", () => {
                    getMovieVideos(element.id);
                });

                main.appendChild(div);
            });
        })
        .catch(err => console.log(err));
}


//  Get Trailer
function getMovieVideos(movieId) {
    const VIDEO_API = `https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=${"608a124a7956fd2050ab34f827686eff"}`;

    fetch(VIDEO_API)
        .then(res => res.json())
        .then(data => {
            if (data.results.length > 0) {
                const trailer = data.results.find(
                    vid => vid.type === "Trailer" && vid.site === "YouTube"
                );

                if (trailer) {
                    const youtubeURL = `https://www.youtube.com/watch?v=${trailer.key}`;
                    window.open(youtubeURL, "_blank");
                } else {
                    alert("No trailer available 😢");
                }
            }
        });
}


//  Search
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const searchItem = search.value;

    if (searchItem) {
        returnMovies(SEARCHAPI + searchItem);
        search.value = "";
    }
});


// Load default movies
returnMovies(APILINK);