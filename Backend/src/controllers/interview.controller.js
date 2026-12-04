const pdfParse = require("pdf-parse")
const {generateInterviewReport, generateResumePdf} = require("../services/ai.services")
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


/**
 * @description Controller to get interview report by interviewer id
 */
async function getInterviewReportByIdController(req, res){
    const {interviewId} = req.params

    const interviewReport = await interviewReportModel.findOne({
        _id: interviewId,
        $or: [
            {user: req.user.id},
            {users: req.user.id}
        ]
    })

    if(!interviewReport){
        return res.status(404).json({
            message: "Interview report not found"
        })
    }

    res.status(200).json({
        message: "Interview report fetched successfully.",
        interviewReport
    })
}


/**
 * @description Controller to get all interview reports of logged in user.
 */
async function getAllInterviewReportsController(req, res){
    const interviewReports = await interviewReportModel.find({
        $or: [
            {user: req.user.id},
            {users: req.user.id}
        ]
    }).sort({
        createdAt: -1
    }).select(
        "-resume -selfDescription -jobDescription -_v -technicalQuestions -behavioralQuestions -behaviorlQuestions -skillGaps -preparationPlan"
    )

    res.status(200).json({
        message: "Interview reports fetched successfully",
        interviewReports
    })
}


/**
 * Controller to generate resume PDF based on user self description, resume and job description
 */
async function generateResumePdfController(req, res){
    const {interviewReportId} = req.params

    const interviewReport = await interviewReportModel.findById(interviewReportId)

    if(!interviewReport){
        return res.status(404).json({
            message: "Interview report not found"
        })
    }

    const {resume, selfDescription, jobDescription} = interviewReport

    const pdfBuffer = await generateResumePdf({
        resume, 
        selfDescription, 
        jobDescription
    })

    res.set({
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename=resume_${interviewReportId}.pdf`
    })

    res.send(pdfBuffer)
}

module.exports = {
    generateInterviewReportController, 
    getInterviewReportByIdController,
    getAllInterviewReportsController,
    generateResumePdfController
}