const express = require("express")
const app = express()

app.get("/", (req, res) => {
    res.send("Express server.")
})

app.use(express.json())
const items = [

{ id: 1, itemName: 'Spoon', color: 'Silver', quantity: 8},

{ id: 2, itemName: 'Fork', color: 'Silver', quantity: 8 }

];

app.post('/items', (req, res) => {
    const newitem = req.body
    if(!newitem.itemName || !newitem.color || !newitem.quantity){
        res.status(400).json({error: "Itemname, color and quantity are required"})
    } else {
        items.push(newitem) 
        res.status(201).json({message: "Item added successfully"})
    }
})

app.get("/items", (req, res) => {
    res.send(items);
})

const PORT = 3008

app.listen(PORT, () => {
    console.log(`Server running successfully ${PORT}`)
})