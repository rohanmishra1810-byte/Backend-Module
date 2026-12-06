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

initializeDatabase().then(() => {
    seedData();
});
