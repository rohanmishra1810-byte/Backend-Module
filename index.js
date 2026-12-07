const initializeDatabase = require("./db/db.connect");
const fs = require("fs");
const Movie = require("./models/movie.models");
const { title } = require("process");

const jsonData = fs.readFileSync("movies.json", "utf-8");
const moviesData = JSON.parse(jsonData);

async function seedData() {
    try {
        for (const movieData of moviesData) {
            const newMovie = new Movie({
                title: movieData.title,
                releaseYear: movieData.releaseYear,
                genre: movieData.genre,
                director: movieData.director,
                actors: movieData.actors,
                language: movieData.language,
                country: movieData.country,
                rating: movieData.rating,
                plot: movieData.plot,
                awards: movieData.awards,
                posterUrl: movieData.posterUrl,
                trailerUrl: movieData.trailerUrl,
            });
            newMovie.save();
        }
        console.log("Data seeded successfully");
    } catch (error) {
        console.error("Error seeding data:", error);
    }
}

initializeDatabase().then(() => {
    seedData();
});

const newMovie = {
    title: "New Movie",
    releaseYear: 2023,
    genre: ["Drama"],
    director: "Zoya Akhtar",
    actors: ["Actor 1", "Actor 2"],
    language: "Hindi",
    country: "India",
    rating: 6.1,
    plot: "A young man and woman fall in love on a Australia trip.",
    awards: "IFA Filmfare Awards",
    posterUrl: "https://example.com/new-poster8.jpg",
    trailerUrl: "https://example.com/new-trailer8.mp4"
}

async function createMovie(newMovie){
    try{
        const movie = new Movie((newMovie))
        const saveMovie = await movie.save()
        console.log("New Movie data:", saveMovie)
    } catch (error) {
        throw error
    }
}
createMovie(newMovie)