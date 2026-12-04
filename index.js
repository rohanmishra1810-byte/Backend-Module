const initializeDatabase = require("./db/db.connect");

const fs = require("fs");
const Movie = require("./models/movie.model");
initializeDatabase();


const jsonData = fs.readFileSync("Movies.json", "utf-8");