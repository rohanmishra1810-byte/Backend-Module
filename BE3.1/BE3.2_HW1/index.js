const express = require("express")
const app = express()

app.get("/", (req, res) => {
    res.send("Hello, Express server.")
})

app.use(express.json())
const books = [

{ id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', year: 1925 },

{ id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee', year: 1960 }

];

app.post('/books', (req, res) => {
    const newBook = req.body
    if(!newBook.title || !newBook.author || !newBook.year){
        res.status(400).json({error: "Title, author and year are required"})
    } else {
        books.push(newBook) 
        res.status(201).json({message: "Book added successfully"})
    }
})

app.get("/books", (req, res) => {
    res.send(books);
})

const PORT = 3005

app.listen(PORT, () => {
    console.log(`Server running successfully ${PORT}`)
})