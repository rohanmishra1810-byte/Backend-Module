const express = require("express")
const app = express()

app.get("/", (req, res) => {
    res.send("Hello, Express server.")
})

app.use(express.json())
const todos = [

{ id: 1, title: 'Water the plants', day: 'Saturday' },

];

app.post('/todos', (req, res) => {
    const newTodo = req.body
    if(!newTodo.title || !newTodo.day){
        res.status(400).json({error: "Title and day are required"})
    } else {
        todos.push(newTodo) 
        res.status(201).json({message: "Todo added successfully"})
    }
})

app.get("/todos", (req, res) => {
    res.send(todos);
})

const PORT = 3006

app.listen(PORT, () => {
    console.log(`Server running successfully ${PORT}`)
})