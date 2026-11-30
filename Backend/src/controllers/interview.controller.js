const pdfParse = require("pdf-parse")
const generateInterviewReport = require("../services/ai.services")
const interviewReportModel = require("../models/interviewReport.model")

/**
 * @description Controller to generate interview report based on your self description, resume and job description
 */
async function generateInterviewReportController(req, res){
    
    try {
        const pdfData = await (new pdfParse.PDFParse(
        Uint8Array.from(req.file.buffer)
        )).getText()
        const resumeContent = pdfData.text

        const {selfDescription, jobDescription} = req.body

        const interviewReportByAi = await generateInterviewReport({
            resume: resumeContent,
            selfDescription,
            jobDescription
        })

        const interviewReport = await interviewReportModel.create({
            user: req.user.id,
            resume: resumeContent,
            selfDescription, 
            jobDescription,
            ...interviewReportByAi   
        })

        res.status(201).json({
            message: "Interview report generated successfully",
            interviewReport
        })
    } catch (error) {
        console.log("Interview controller error:", error)

        res.stats(500).jsno({
            message: error.message
        })
    }
}



module.exports = {generateInterviewReportController}