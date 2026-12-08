// role of app.js - initiate server (create a server instance) and create routes (apis)

const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require('cors')

const app = express()

app.use(express.json())
app.use(cookieParser())

// CORS configuration
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

/* require all the routes here */
const authRouter = require("./src/routes/auth.routes")
const interviewRouter = require("./src/routes/interview.routes")
const waitlistRouter = require("./src/routes/waitlist.routes")

/* using all routes here */
app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)
app.use("/api/waitlist", waitlistRouter)

module.exports = app