const initializeDatabase = require('./db/db.connect');
const fs = require('fs');
const Car = require('./models/car.model');

const jsonData = fs.readFileSync('car.json', 'utf-8');
const cars = JSON.parse(jsonData);

async function seedData() {
    try {
        for (const car of cars) {
            const newCar = new Car({
                brand: car.brand,
                model: car.model,
                year: car.year,
                bodyStyle: car.bodyStyle,
                fuelType: car.fuelType,
                transmission: car.transmission,
                engine: car.engine,
                mileage: car.mileage,
                color: car.color,
                price: car.price,
                condition: car.condition,
                description: car.description,
                photos: car.photos,
            });
            await newCar.save();
        }
        console.log("Data seeded successfully");
    } catch (error) {
        console.log("Error seeding the data", error);
    }
}

    const carData = {
    brand: "Ford",
    model: "Mustang",
    year: 2019,
    bodyStyle: "Convertible",
    fuelType: "Gasoline",
    transmission: "Automatic",
    engine: "5.0L V8",
    mileage: 25000,
    color: "Red",
    price: 3500000,
    condition: "Used",
    description: "Exciting Ford Mustang convertible with powerful V8 engine.",
    photos: [
        "https://example.com/mustang-photo1.jpg",
        "https://example.com/mustang-photo2.jpg",
        "https://example.com/mustang-photo3.jpg"
    ]
    };

    const carData1 = {
    brand: "Honda",
    model: "Civic",
    year: 2018,
    bodyStyle: "Coupe",
    fuelType: "Gasoline",
    transmission: "Manual",
    engine: "1.5L Turbocharged Inline-4",
    mileage: 40000,
    color: "Black",
    price: 1800000,
    condition: "Used",
    description: "Sporty Civic coupe with low mileage and manual transmission.",
    photos: [
        "https://example.com/civic-photo1.jpg",
        "https://example.com/civic-photo2.jpg",
        "https://example.com/civic-photo3.jpg"
    ]
    };

    //function to add new data in DB

    async function addCarData(carData){
        try{
            const car = new Car((carData))
            const saveCar = await car.save()
        }catch(error){
            console.log(error)
        }
    }

    //Read all cars

    async function readAllCars(){
        try{
            const allCars = await Car.find()
            console.log(allCars)
        }catch(error){
            console.log(error)
        }
    }

    //function to read cars by brand ("Ford")

    async function readCarsByBrand(carName){
        try{
            const car = await Car.findOne({brand: carName})
            console.log(car)
        }catch(error){
            console.log(error)
        }
    }

    //function to read cars by color ("Black")

    async function readByColor(carColor){
        try{
            const car = await Car.findOne({color: carColor})
            console.log(car)
        }catch(error){
            console.log(error)
        }
    }

    //function to update the price of a car with model "Corolla"

    async function updateCarPrice(carModel, dataToUpdate){
        try{
            const car = await Car.findOneAndUpdate({model: carModel}, dataToUpdate, {new: true})
            console.log(car)
        }catch(error){
            console.log(error)
        }
    }

    //function to update the condition of a car with model "Model S"

    async function updateCarCondition(carModel, dataToUpdate){
        try{
            const car = await Car.findOneAndUpdate({model: carModel}, dataToUpdate, {new: true})
            console.log(car)
        }catch(error){
            console.log(error)
        }
    }

    //function to delete a car by ID

    async function deleteCarById(carId){
        try{
            const deletedData = await Car.findByIdAndDelete(carId)
            console.log(deletedData)
        }catch(error){
            console.log(error)
        }
    }

    //function to delete a car by its body style

    async function deleteCarByStyle(carBody){
        try{
            const deletedData = await Car.findOneAndDelete({bodyStyle: carBody})
            console.log(deletedData)
        }catch(error){
            console.log(error)
        }
    }

    initializeDatabase().then(() => {
        // seedData();
        // addCarData(carData);
        // addCarData(carData1);
        // readAllCars()
        // readCarsByBrand("Ford")
        // readByColor("Black")
        // updateCarPrice("Corolla", {price: "2300000"})
        // updateCarCondition("Model S", {condition: "Used"})
        // deleteCarById("6b15a2da52764bd32281e6b1")
        deleteCarByStyle("Coupe")
    });
