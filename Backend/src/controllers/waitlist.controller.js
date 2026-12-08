const waitlistModel = require("../models/waitlist.model")

// save interested users emaik
async function joinWailistController(req, res){
    try{
        const {email} = req.body;

        if(!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())){
            return res.status(400).json({
                message: "Please provide a valid email address"
            })
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await waitlistModel.findOne({
            email: normalizedEmail
        })

        if(existingUser){
            return res.status(409).json({
                message: "This email is already resgistered"
            })
        }

        const newUser = await waitlistModel.create({
            email: normalizedEmail
        })

        return res.status(201).json({
            message: "Successfully joined the waitlist!",
            user: {
                email: newUser.email,
                createdAt: newUser.createdAt
            }
        })
    }catch(error){
        // handling duplicates submissions 
        if(error.code === 11000){
            return res.status(409).json({
                message: "This email is already registered"
            })
        }

        console.log("Waitlist controller error:", error)

        return res.status(500).json({
            message: "Something went wrong. Please try again"
        })
    }
}

module.exports = {
    joinWailistController
}