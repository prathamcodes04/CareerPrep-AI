const express = require("express")
const authMiddleware = require("../middlewares/auth.middleware")
const interviewController = require("../controllers/interview.controller")
const upload = require("../middlewares/file.middleware")
<<<<<<< HEAD
const {interviewGenerationLimiter} = require("../middlewares/rateLimit.middleware")

=======
const { interviewGenerationLimiter } = require("../middlewares/rateLimit.middleware")
>>>>>>> 5cea66ca186237dd67fc2c21f41b1d5e2afb903c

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
<<<<<<< HEAD
interviewRouter.post("/", authMiddleware.authUser, interviewGenerationLimiter, upload.single("resume"),interviewController.generateInterviewReportController,)
=======
interviewRouter.post(
    "/",
    authMiddleware.authUser,
    interviewGenerationLimiter,
    upload.single("resume"),
    interviewController.generateInterviewReportController
)
>>>>>>> 5cea66ca186237dd67fc2c21f41b1d5e2afb903c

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
