const express = require("express")
const authMiddleware = require("../middlewares/auth.middleware")
const interviewController = require("../controllers/interview.controller")
const upload = require("../middlewares/file.middleware")
const { interviewGenerationLimiter } = require("../middlewares/rateLimit.middleware")

const interviewRouter = express.Router()

/**
 * @route POST /api/interview/
 * @description Generate a new interview report
 * @access Private
 *
 * Order matters:
 * 1. Authenticate the user.
 * 2. Apply the per-user rate limit.
 * 3. Process the uploaded resume.
 * 4. Generate and save the report.
 */
interviewRouter.post(
    "/",
    authMiddleware.authUser,
    interviewGenerationLimiter,
    upload.single("resume"),
    interviewController.generateInterviewReportController
)

/**
 * @route GET /api/interview/report/:interviewId
 * @description Get interview report by interviewId
 * @access Private
 */
interviewRouter.get("/report/:interviewId", authMiddleware.authUser, interviewController.getInterviewReportByIdController)

/**
 * @route GET /api/interview/
 * @description Get all interview reports of logged-in user
 * @access Private
 */
interviewRouter.get("/", authMiddleware.authUser, interviewController.getAllInterviewReportsController)

/**
 * @route POST /api/interview/resume/pdf/:interviewReportId
 * @description Generate a resume PDF
 * @access Private
 */
interviewRouter.post("/resume/pdf/:interviewReportId", authMiddleware.authUser, interviewController.generateResumePdfController)

module.exports = interviewRouter
