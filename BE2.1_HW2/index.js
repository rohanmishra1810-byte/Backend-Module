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




const newHotel = {
  name: "New Hotel",
  category: "Mid-Range",
  location: "123 Main Street, Frazer Town",
  rating: 4.0,
  reviews: [],
  website: "https://hotel-example.com",
  phoneNumber: "+1234567890",
  checkInTime: "2:00 PM",
  checkOutTime: "12:00 PM",
  amenities: ["Laundry", "Room Service"],
  priceRange: "$$$ (31-60)",
  reservationsNeeded: true,
  isParkingAvailable: true,
  isWifiAvailable: true,
  isPoolAvailable: false,
  isSpaAvailable: false,
  isRestaurantAvailable: true,
  photos: ["https://example.com/hotel-photo1.jpg", "https://example.com/hotel-photo2.jpg"],
};

async function createHotel(newHotel){
    try{
        const hotel = new Hotel((newHotel))
        const saveHotel = await hotel.save()
        console.log("New Hotel data:", saveHotel)
    } catch (error) {
        throw error
    }
}


initializeDatabase().then(() => {
    seedData();
    createHotel(newHotel)
});
