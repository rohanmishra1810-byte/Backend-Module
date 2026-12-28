const express = require("express")

const app = express()


app.get("/", (req, res) => {
    res.send("Hello Express")
})
app.use(express.json())
const cars = [
    {id: 1, make: "Toyota", model: "Camry", year:2022}
]
app.post('/cars', (req, res) =>{
    const newCar = req.body
    if(!newCar.make || !newCar.model || !newCar.year){
        res.status(400).json({error: "Make, Model and Year are required."})
    } else {
        cars.push(newCar)
        res.status(201).json({message: "Car added successfully.", car: newCar})
    }
})

app.get("/cars", (req, res) =>{
    res.send(cars);
})

const PORT = 3004

app.listen(PORT, () => {
    console.log(`Server running successfully ${PORT}`)
})