const express = require("express")
const waitlistController = require("../controllers/waitlist.controller")

// router
const waitlistRouter = express.Router()

/**
 * @router POST /api/waitlist
 * @description hanldes users entered email
 * @access Public
 */
waitlistRouter.post("/", waitlistController.joinWailistController)

module.exports = waitlistRouter;