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



//Create new restaurant data
const newRestaurant = {
  name: "Somi",
  cuisine: ["Greek"],
  location: "11 Main Road, Gem",
  rating: 4.3,
  reviews: [],
  website: "https://somi-example.com",
  phoneNumber: "+1234997390",
  openHours: "Tue-Sun: 11:00 AM - 10:00 PM",
  priceRange: "$$ (11-30)",
  reservationsNeeded: false,
  isDeliveryAvailable: true,
  menuUrl: "https://somi-example.com/menu",
  photos: ["https://example.com/somi-photo1.jpg", "https://example.com/somi-photo2.jpg"],
};
const newRestaurant2 = {
  name: "Yo China",
  cuisine: ["Chinese", "Italian"],
  location: "MG Road, Bangalore",
  rating: 3.9,
  reviews: [],
  website: "https://yo-example.com",
  phoneNumber: "+1288997392",
  openHours: "Tue-Sun: 10:00 AM - 11:00 PM",
  priceRange: "$$$ (31-60)",
  reservationsNeeded: true,
  isDeliveryAvailable: false,
  menuUrl: "https://yo-example.com/menu",
  photos: ["https://example.com/yo-photo1.jpg", "https://example.com/yo-photo2.jpg", "https://example.com/yo-photo3.jpg"]
};


async function createRestaurant(newRestaurant){
    try{
        const restaurant = new Restaurant((newRestaurant))
        const saveRestaurant = await restaurant.save()
        // console.log("New Movie data:", saveRestaurant)
    } catch (error) {
        throw error
    }
}
// to get all the restaurant in the database
async function readAllRestaurants(){
    try{
        const allRestaurants = await Restaurant.find()
        // console.log(allRestaurants)
    } catch(error){
        console.log(error)
    }
}

// read by restaurant name 

async function readByName(restaurantTitle){
    try{
        const reataurant = await Restaurant.findOne({name: restaurantTitle})
        console.log(reataurant)
    } catch(error){
    console.log(error)
}

}

//read all restaurants which offers reservations

async function reservationRestraunts(){
    try{
        const reservation = await Restaurant.find({reservationsNeeded: true})
        // console.log(reservation)
    } catch(error){
        console.log(error)
    }
}

//restaurants which offers delivery

async function offersDelivery(){
    try{
        const delivery = await Restaurant.find({isDeliveryAvailable: true})
        // console.log(delivery)
    } catch(error){
        console.log(error)
    }
}

// read a restaurant by phone number

async function byPhoneNumber(restaurantPhone){
    try{
        const phoneNumber = await Restaurant.find({phoneNumber: restaurantPhone})
        // console.log(phoneNumber)
    }catch(error){
        console.log(error)
    }
}

//read all restaurants by cuisine ("Italian")

async function byCusine(cuisineName){
    try{
        const byCuisineName = await Restaurant.find({cuisine: cuisineName})
        // console.log(byCuisineName)
    }catch(error){
        console.log(error)
    }
}

//function that accepts a restaurant ID and an object with updated data

async function updateRestaurant(restaurantId, dataToUpdate){
    try{
        const updatedRestaurant = await Restaurant.findByIdAndUpdate(restaurantId, dataToUpdate, {new: true})
        console.log(updatedRestaurant)
    }catch(error){
        console.log(error)
    }
}


//function that accepts a restaurant name and an object with updated data

async function updateRestaurantDetail(restaurantName, dataToUpdate){
    try{
        const updatedRestaurant = await Restaurant.findOneAndUpdate({name: restaurantName}, dataToUpdate, {new: true})
        console.log(updatedRestaurant)
    }catch(error){
        console.log(error)
    }
}

//function that accepts a restaurant's phone number and an object with updated data

async function updateRestaurantDetail1(restaurantPhone, dataToUpdate){
    try{
        const updatedData = await Restaurant.findOneAndUpdate({phoneNumber: restaurantPhone}, dataToUpdate, {new: true})
        console.log(updatedData)
    }catch(error){
        console.log(error)
    }
}

//function deleteRestaurantById that accepts a restaurant ID and deletes the restaurant data from the db

async function deleteRestaurantById(restaurantId){
    try{
        const deletedRestaurant = await Restaurant.findByIdAndDelete(restaurantId)
        console.log(deletedRestaurant)
    }catch(error){
        conosle.log("Error in finding the id and deleting", error)
    }
}

//function deleteRestaurantByName that accepts a restaurant name and deletes the restaurant data from the db

async function deleteRestaurantByName(restaurantName){
    try{
        const deletedRestaurant = await Restaurant.findOneAndDelete({name: restaurantName})
        console.log(deletedRestaurant)
    }catch(error){
        conosle.log("Error in finding the Name and deleting", error)
    }
}

initializeDatabase().then(() => {
    // seedData();
    // createRestaurant(newRestaurant);
    // createRestaurant(newRestaurant2);
    // readAllRestaurants()
    // readByName("Yo China")
    // reservationRestraunts()
    // offersDelivery()
    // byPhoneNumber("+1288997392")
    // byCusine("Italian")
    // updateRestaurant("6b2c056678c93e1b70d2b732", {rating: 4.1})
    // updateRestaurantDetail("Somi", {name: "Som Sarovar"})
    // updateRestaurantDetail1("+1288997392", {isDeliveryAvailable: true})
    // deleteRestaurantById("6b2c056678c93e1b70d2b731")
    deleteRestaurantByName("Som Sarovar")
});

