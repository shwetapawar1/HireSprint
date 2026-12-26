require("dotenv").config({ path: "../.env" });

console.log("Mongo URI loaded:", !!process.env.MONGODB_URI);

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/user");


const createAdmin = async () => {

   try{
       await mongoose.connect(process.env.MONGODB_URI);

       const existingAdmin = await User.findOne({
        email: "admin1@hiresprint.com",
       });
         
       if(existingAdmin){
        console.log("Admin already exists");
        return;
       }

       const hashedPassword = await bcrypt.hash("Admin1@123", 12);

       await User.create({
        name: "HireSprint Admin",
        email: "admin1@hiresprint.com",
        password: hashedPassword,
        role: "admin",
       });

       console.log("Admin created successfully");


   }catch(error){
    console.log(error);

   }finally{
    await mongoose.disconnect();
   }
}
createAdmin();