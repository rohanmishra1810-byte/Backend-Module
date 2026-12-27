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
        // console.log("New Movie data:", saveMovie)
    } catch (error) {
        throw error
    }
}
// createMovie(newMovie)


//find a movie with a perticular title

async function readmovieByTitle(movieTitle){
 try{
    const movie = await Movie.findOne({title: movieTitle})
    // console.log(movie)
 } catch(error){
    throw error
 }

}


// to get all the movies in the database

async function readAllMovies(){
    try{
        const allMovies = await Movie.find()
        // console.log(allMovies)
    }
    catch (error){
        console.log(error)
    }
}

// get movie by director name

async function readMovieByDirector(directorName){
    try{
        const movieByDirector = await Movie.find({director: directorName})
        // console.log(movieByDirector)
    } catch(error){
        console.log(error)
    }
}



// find a movie by ID and update it's rating

async function updateMovie(movieID, dataToUpdate){
    try{
        const updatedMovie = await Movie.findByIdAndUpdate(movieID, dataToUpdate, {new: true})
        // console.log(updatedMovie)
    }catch(error){
        console.log("Error in updating Movie rating", error)
    }
}

//find one data and update it's value

async function updateMovieDetail(movieTitle, dataToUpdate){
    try{
        const updateMovie = await Movie.findOneAndUpdate({title: movieTitle}, dataToUpdate, {new: true})
        // console.log(updateMovie)
    }catch(error){
        console.log("Error in changing data:", error)
    }
}
// find a movie by id and delete it from database

async function deleteMovie(movieId){
    try{
        const deletedMovie = await Movie.findByIdAndDelete(movieId)
    }catch(error){
        console.log("Error in deleting movie", error)
    }
}


//delete by title

async function deleteMovieFromDb(movieTitle){
    try{
        const deletedMovie = await Movie.findOneAndDelete({title: movieTitle})
        console.log(deletedMovie)
    }catch(error){
        console.log("Error in deleting movie by title", error)
    }
}
initializeDatabase().then(() => {
    // seedData();
    // readmovieByTitle("Dilwale Dulhania Le Jayenge")
    // readAllMovies()
    // readMovieByDirector("Kabir Khan")
    // updateMovie("6b2d556cc0092295de2a0d45", {releaseYear: 2002})
    // updateMovieDetail("Kabhi Khushi Kabhie Gham", {releaseYear: 2001})
    // deleteMovie("6b2bcd21e34a6af5e8a4d783")
    deleteMovieFromDb("3 Idiots")
});