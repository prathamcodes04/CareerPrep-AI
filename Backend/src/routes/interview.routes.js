const express = require("express")
const authMiddleware = require("../middlewares/auth.middleware")
const interviewController = require("../controllers/interview.controller")
const upload = require("../middlewares/file.middleware")


const interviewRouter = express.Router()

/**
 * @ POST /api/interview/
 * @description generate a new interview report on the basis on user self description, resume pdf and job description
 * @access private
 */
interviewRouter.post("/", authMiddleware.authUser, upload.single("resume"),interviewController.generateInterviewReportController, )

/**
 * @route GET /api/interview/report/:interviewId
 * @description get interview report by interviewI
 * @access private
 */


/**
 * @route GET /api/interview/
 * @description get all interview reports of logged in user
 * @access private
 */


/**
 * @route GET /api/interview/
 * @description generate resume pdf on the basis on user self description, resume pdf and job description
 * @access private
 */




module.exports = interviewRouter