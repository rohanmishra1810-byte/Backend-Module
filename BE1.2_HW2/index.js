const initializeDatabase = require('./db/db.connect');
const fs = require('fs');
const Book = require('./models/book.model');

const jsonData = fs.readFileSync('book.json', 'utf-8');
const books = JSON.parse(jsonData);

async function seedData() {
    try {
        for (const book of books) {
            const newBook = new Book({
                title: book.title,
                author: book.author,
                publishedYear: book.publishedYear,
                genre: book.genre,
                language: book.language,
                country: book.country,
                rating: book.rating,
                summary: book.summary,
                coverImageUrl: book.coverImageUrl,
            });
            await newBook.save();
        }
        console.log("Data seeded successfully");
    } catch (error) {
        console.log("Error seeding the data", error);
    }
}

initializeDatabase().then(() => {
    seedData();
});
