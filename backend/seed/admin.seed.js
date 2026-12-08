// const mongoose = require("mongoose")
// const User = require("../models/User")
// const dbConnect = require("../config/dbConnect")
// const asyncHandler = require("../middleware/asyncHandler")
// dbConnect()

// const seedAdmin =asyncHandler(async() => {

//     const adminEmail = "balaji@gmail.com"

//     const adminExists = await User.findOne({email: adminEmail})

//     if(adminExists){
//         process.exit()
//     }

//     await User.create({
//         name: "Balaji",
//         email: adminEmail,
//         password: "password123",
//         role: "admin",
//         isApproved: true
//     })

//     process.exit()
// })

// seedAdmin()


require("dotenv").config();

const mongoose = require("mongoose");
const User = require("../models/User");
const dbConnect = require("../config/dbConnect");

const seedAdmin = async () => {
    try {
        await dbConnect();

        const adminEmail = "balaji@gmail.com";

        const adminExists = await User.findOne({
            email: adminEmail
        });

        if (adminExists) {
            console.log("Admin already exists!");
            return;
        }

        await User.create({
            name: "Balaji",
            email: adminEmail,
            password: "password123",
            role: "admin",
            batch: "2020-2024",
            department: "Computer Science",
            registerNumber: "922222104303",
            isApproved: true
        });

        console.log("Admin created successfully!");
    } catch (error) {
        console.error("Admin creation failed:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

seedAdmin();
