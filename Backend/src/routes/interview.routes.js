const express = require("express")
const authMiddleware = require("../middlewares/auth.middleware")
const interviewController = require("../controllers/interview.controller")
const upload = require("../middlewares/file.middleware")
const {interviewGenerationLimiter} = require("../middlewares/rateLimit.middleware")


const interviewRouter = express.Router()

/**
 * @ POST /api/interview/
 * @description generate a new interview report on the basis on user self description, resume pdf and job description
 * @access private
 */
interviewRouter.post("/", authMiddleware.authUser, interviewGenerationLimiter, upload.single("resume"),interviewController.generateInterviewReportController,)

/**
 * @route GET /api/interview/report/:interviewId
 * @description get interview report by interviewId
 * @access private
 */
interviewRouter.get("/report/:interviewId", authMiddleware.authUser, interviewController.getInterviewReportByIdController)

/**
 * @route GET /api/interview/
 * @description get all interview reports of logged in user
 * @access private
 */
interviewRouter.get("/", authMiddleware.authUser, interviewController.getAllInterviewReportsController)

/**
 * @route POST /api/interview/
 * @description generate resume pdf on the basis on user self description, resume pdf and job description
 * @access private
 */
interviewRouter.post("/resume/pdf/:interviewReportId", authMiddleware.authUser, interviewController.generateResumePdfController)



module.exports = interviewRouter