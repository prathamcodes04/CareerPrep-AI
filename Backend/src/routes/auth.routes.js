const express = require('express')
const authController = require("../controllers/auth.controller")
const authMiddleware = require("../middlewares/auth.middleware")
const {
<<<<<<< HEAD
    loginLimiter, 
    registerLimiter,
    interviewGenerationLimiter
=======
    loginLimiter,
    registerLimiter
>>>>>>> 5cea66ca186237dd67fc2c21f41b1d5e2afb903c
} = require("../middlewares/rateLimit.middleware")

const authRouter = express.Router()

/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access Public
 */
authRouter.post("/register", registerLimiter, authController.registerUserController)

/**
 * @route POST /api/auth/login
 * @description Login user with email and password
 * @access Public
 */
authRouter.post("/login", loginLimiter, authController.loginUserController)

/**
 * @route GET /api/auth/logout
 * @description Clear token from user cookie and add token to the blacklist
 * @access Public
 */
authRouter.get("/logout", authController.logoutUserController)

/**
 * @route GET /api/auth/get-me
 * @description Get current user's login info
 * @access Private
 */
authRouter.get("/get-me", authMiddleware.authUser, authController.getMeController)

module.exports = authRouter
