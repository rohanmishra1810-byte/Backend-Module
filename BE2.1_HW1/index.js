const initializeDatabase = require('./db/db.connect');
const fs = require('fs');
const Restaurant = require('./models/restaurant.model');

const jsonData = fs.readFileSync('restaurant.json', 'utf-8');
const restaurants = JSON.parse(jsonData);

async function seedData() {
    try {
        for (const restaurant of restaurants) {
            const newRestaurant = new Restaurant({
                name: restaurant.name,
                cuisine: restaurant.cuisine,
                location: restaurant.location,
                rating: restaurant.rating,
                reviews: restaurant.reviews,
                website: restaurant.website,
                phoneNumber: restaurant.phoneNumber,
                openHours: restaurant.openHours,
                priceRange: restaurant.priceRange,
                reservationsNeeded: restaurant.reservationsNeeded,
                isDeliveryAvailable: restaurant.isDeliveryAvailable,
                menuUrl: restaurant.menuUrl,
                photos: restaurant.photos,
            });
            await newRestaurant.save();
        }
        console.log("Data seeded successfully");
    } catch (error) {
        console.log("Error seeding the data", error);
    }
}




const newRestaurant = {
  name: "Cha Cha",
  cuisine: ["Spanish"],
  location: "123 Main Street, Anytown",
  rating: 4.0,
  reviews: [],
  website: "https://example.com",
  phoneNumber: "+1234567890",
  openHours: "Mon-Sun: 11:00 AM - 10:00 PM",
  priceRange: "$$ (11-30)",
  reservationsNeeded: true,
  isDeliveryAvailable: true,
  menuUrl: "https://example.com/menu",
  photos: ["https://example.com/photo1.jpg", "https://example.com/photo2.jpg"],
};

async function createRestaurant(newRestaurant){
    try{
        const restaurant = new Restaurant((newRestaurant))
        const saveRestaurant = await restaurant.save()
        console.log("New Movie data:", saveRestaurant)
    } catch (error) {
        throw error
    }
}


initializeDatabase().then(() => {
    seedData();
    createRestaurant(newRestaurant)
});