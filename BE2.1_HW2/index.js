const initializeDatabase = require('./db/db.connect');
const fs = require('fs');
const Hotel = require('./models/hotel.model');

const jsonData = fs.readFileSync('hotel.json', 'utf-8');
const hotels = JSON.parse(jsonData);

async function seedData() {
    try {
        for (const hotel of hotels) {
            const newHotel = new Hotel({
                name: hotel.name,
                category: hotel.category,
                location: hotel.location,
                rating: hotel.rating,
                reviews: hotel.reviews,
                website: hotel.website,
                phoneNumber: hotel.phoneNumber,
                checkInTime: hotel.checkInTime,
                checkOutTime: hotel.checkOutTime,
                amenities: hotel.amenities,
                priceRange: hotel.priceRange,
                reservationsNeeded: hotel.reservationsNeeded,
                isParkingAvailable: hotel.isParkingAvailable,
                isWifiAvailable: hotel.isWifiAvailable,
                isPoolAvailable: hotel.isPoolAvailable,
                isSpaAvailable: hotel.isSpaAvailable,
                isRestaurantAvailable: hotel.isRestaurantAvailable,
                photos: hotel.photos,
            });
            await newHotel.save();
        }
        console.log("Data seeded successfully");
    } catch (error) {
        console.log("Error seeding the data", error);
    }
}



//new hotel data
const newHotel1 = {
  name: "Lake View",
  category: "Mid-Range",
  location: "124 Main Street, Anytown",
  rating: 3.2,
  reviews: [],
  website: "https://lake-view-example.com",
  phoneNumber: "+1234555890",
  checkInTime: "2:00 PM",
  checkOutTime: "12:00 PM",
  amenities: ["Laundry", "Boating"],
  priceRange: "$$$ (31-60)",
  reservationsNeeded: true,
  isParkingAvailable: false,
  isWifiAvailable: true,
  isPoolAvailable: false,
  isSpaAvailable: false,
  isRestaurantAvailable: false,
  photos: ["https://example.com/hotel1-photo1.jpg", "https://example.com/hotel1-photo2.jpg"],
};
//new hotel data
const newHotel2 = {
  name: "Sunset Resort",
  category: "Resort",
  location: "12 Main Road, Anytown",
  rating: 4.0,
  reviews: [],
  website: "https://sunset-example.com",
  phoneNumber: "+1299655890",
  checkInTime: "2:00 PM",
  checkOutTime: "11:00 AM",
  amenities: ["Room Service", "Horse riding", "Boating", "Kids Play Area", "Bar"],
  priceRange: "$$$$ (61+)",
  reservationsNeeded: true,
  isParkingAvailable: true,
  isWifiAvailable: true,
  isPoolAvailable: true,
  isSpaAvailable: true,
  isRestaurantAvailable: true,
  photos: ["https://example.com/hotel2-photo1.jpg", "https://example.com/hotel2-photo2.jpg"],
};

async function createHotel(newHotel){
    try{
        const hotel = new Hotel((newHotel))
        const saveHotel = await hotel.save()
        // console.log("New Hotel data:", saveHotel)
    } catch (error) {
        throw error
    }
}

//read all hotels from the database

async function readAllHotels(){
    try{
        const allHotels = await Hotel.find()
        // console.log(allHotels)
    }catch(error){
        console.log(error)
    }
}

// Read a hotel by its name
async function readHotelByName(hotelName) {
    try {
        const hotel = await Hotel.findOne({ name: hotelName });
        // console.log(hotel);
    } catch (error) {
        console.log(error);
    }
}

// Read all hotels which offer parking space
async function readHotelsWithParking() {
    try {
        const hotels = await Hotel.find({ isParkingAvailable: true });
        // console.log(hotels);
    } catch (error) {
        console.log(error);
    }
}

// Read all hotels which have a restaurant available
async function readHotelsWithRestaurant() {
    try {
        const hotels = await Hotel.find({ isRestaurantAvailable: true });
        // console.log(hotels);
    } catch (error) {
        console.log(error);
    }
}

// Read all hotels by category
async function readHotelsByCategory(hotelCategory) {
    try {
        const hotels = await Hotel.find({ category: hotelCategory });
        // console.log(hotels);
    } catch (error) {
        console.log(error);
    }
}

// Read all hotels by price range
async function readHotelsByPriceRange(hotelPriceRange) {
    try {
        const hotels = await Hotel.find({ priceRange: hotelPriceRange });
        // console.log(hotels);
    } catch (error) {
        console.log(error);
    }
}

// Read all hotels with a 4.0 rating
async function readHotelsByRating(hotelRating) {
    try {
        const hotels = await Hotel.find({ rating: hotelRating });
        // console.log(hotels);
    } catch (error) {
        console.log(error);
    }
}

// Read a hotel by phone number
async function readHotelByPhoneNumber(hotelPhoneNumber) {
    try {
        const hotel = await Hotel.findOne({ phoneNumber: hotelPhoneNumber });
        console.log(hotel);
    } catch (error) {
        console.log(error);
    }
}

//function that accepts a hotel ID and an object with updated data

async function updateHotel(hotelId, dataToUpdate){
    try{
        const updatedData = await Hotel.findByIdAndUpdate(hotelId, dataToUpdate, {new: true})
        console.log(updatedData)
    } catch(error){
        console.log(error)
    }
}


//function that accepts a hotel name and an object with updated data

async function updateHotelByName(hotelName, dataToUpdate){
    try{
        const updatedData =  await Hotel.findOneAndUpdate({name: hotelName}, dataToUpdate, {new: true})
        console.log(updatedData)
    } catch(error){
        console.log(error)
    }
}

// function that accepts a hotel's phone number and an object with updated data

async function updateHotelByPhone(hotelPhone, dataToUpdate){
    try{
        const updatedData = await Hotel.findOneAndUpdate({phoneNumber: hotelPhone}, dataToUpdate, {new: true})
        console.log(updatedData)
    } catch(error) {
        console.log(error)
    }
}

//function deleteHotelById that accepts a hotel ID and deletes the hotel data from the db

async function deleteHotelById(hotelId){
    try{
        const deletedData = await Hotel.findByIdAndDelete(hotelId)
        console.log(deletedData)
    }catch(error){
        console.log("Error in finding the id and deleting", error)
    }
}

//function deleteHotelByPhoneNumber that accepts a hotel's phone number and deletes the hotel data from the db

async function deleteHotelByPhoneNumber(hotelPhone){
    try{
        const deletedData = await Hotel.findOneAndDelete({phoneNumber: hotelPhone})
        console.log(deletedData)
    }catch(error){
        console.log("Error in finding the id and deleting", error)
    }
}

initializeDatabase().then(() => {
    // seedData();
    // createHotel(newHotel1);
    // createHotel(newHotel2);
    // readAllHotels()
    // readHotelByName("Lake View");
    // readHotelsWithParking();
    // readHotelsWithRestaurant();
    // readHotelsByCategory("Mid-Range");
    // readHotelsByPriceRange("$$$$ (61+)");
    // readHotelsByRating(4.0);
    // readHotelByPhoneNumber("+1299655890");
    // updateHotel("6b2c0d7bee540ee82f3247d9", {checkOutTime: "11:00 AM"})
    // updateHotelByName("Sunset Resort", {rating: 4.2})
    // updateHotelByPhone("+1299655890", {phoneNumber: "+1997687392"})
    // deleteHotelById("6b219750ed0f125442020698")
    deleteHotelByPhoneNumber("+1234555890")
});
