
const { rateLimit } = require("express-rate-limit")

// Login: maximum 5 failed attempts in 15 minutes
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,
    skipSuccessfulRequests: true,
    message: {
        message: "Too many login attempts. Please try again after 15 minutes."
    }
})

// Register: maximum 5 requests per hour
const registerLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        message: "Too many registration attempts. Please try again after an hour."
    }
})

// Interview generation: maximum 3 requests per user in 15 minutes
// This limiter runs AFTER authUser, so each account gets its own quota.
const interviewGenerationLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 3,
    keyGenerator: (req) => String(req.user.id),
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        message: "You have reached the interview generation limit. Please try again after 15 minutes."
    }
})

module.exports = {
    loginLimiter,
    registerLimiter,
    interviewGenerationLimiter
}
