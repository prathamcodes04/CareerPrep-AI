const { rateLimit } = require("express-rate-limit")

// Protect public authentication endpoints from repeated automated requests.
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,
    skipSuccessfulRequests: true,
    message: {
        message: "Too many login attempts. Please try again after 15 minutes."
    }
})

const registerLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        message: "Too many registration attempts. Please try again after an hour."
    }
})

// This limiter runs AFTER authUser, so every account gets its own quota,
// even when multiple users share the same public IP (for example, college Wi-Fi).
const interviewGenerationLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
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
