const initializeDatabase = require('./db/db.connect');
const fs = require('fs');
const Profile = require('./models/profile.model');

const jsonData = fs.readFileSync('profile.json', 'utf-8');
const profiles = JSON.parse(jsonData);

async function seedData() {
    try {
        for (const profile of profiles) {
            const newProfile = new Profile({
                fullName: profile.fullName,
                username: profile.username,
                bio: profile.bio,
                profilePicUrl: profile.profilePicUrl,
                followingCount: profile.followingCount,
                followerCount: profile.followerCount,
                companyName: profile.companyName,
                location: profile.location,
                portfolioUrl: profile.portfolioUrl,
            });
            await newProfile.save();
            newProfile.save();
        }
    } catch (error) {
        console.log("Error seeding the data", error);
    }
}

initializeDatabase().then(() => {
    seedData();
});
