const mongoose = require("mongoose")

// schema
const waitlistScehma = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
},{
    timestamps: true
})


// model
const waitlistModel = mongoose.model("Waitlist", waitlistScehma)

// export
module.exports = waitlistModel