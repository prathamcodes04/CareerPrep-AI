import { useContext, useEffect } from "react";
import { generateInterviewReport, generateInterviewReportById, getAllInterviewReports, generateResumePdf } from "../services/interview.api";
import { InterviewContext } from "../interview.context";
import { useParams } from "react-router";


// custom hook
export const useInterview = () => {
    //accessing data provided by InterviewContext
    const context = useContext(InterviewContext)
    const {interviewId} = useParams()

    if(!context){
        throw new Error("useInterview must be used within an InterviewProvider")
    }

    // destructuring interview context
    const {loading, setLoading, report, setReport, reports, setReports} = context


    const generateReport = async({jobDescription, selfDescription, resumeFile}) => {
        setLoading(true)
        let response
        try {
            response = await generateInterviewReport({jobDescription, selfDescription, resumeFile})
            setReport(response.interviewReport)
        } catch (error) {
            console.log(error)
        }finally{
            setLoading(false)
        }

        return response?.interviewReport
    }

    const getReportById = async(interviewId) => {
        setLoading(true)
        let response
        try {
            response = await generateInterviewReportById(interviewId)
            setReport(response.interviewReport)
        } catch (error) {
            console.log(error)
        }finally{
            setLoading(false)
        }

        return response?.interviewReport
    }

    const getReports = async() => {
        setLoading(true)
        let response
        try {
            response = await getAllInterviewReports()
            setReports(response.interviewReports)
        } catch (error) {
            console.log(error)
        }finally{
            setLoading(false)
        }

        return response?.interviewReport
    }

    const getResumePdf = async(interviewReportId) => {
        setLoading(true)
        let response
        try{
            response = await generateResumePdf(interviewReportId)
            const url = window.URL.createObjectURL(new Blob([ response ], {type: "application/pdf"}))
            const link = document.createElement("a")
            link.href = url
            link.setAttribute("download", `resume_${interviewReportId}.pdf`)
            document.body.appendChild(link)
            link.click()
            link.remove()
            window.setTimeout(() => window.URL.revokeObjectURL(url), 1000)
        }catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if(interviewId){
            getReportById(interviewId)
        }else{
            getReports()
        }
    }, [interviewId])

    return {loading, report, reports, generateReport, getReportById, getReports, getResumePdf}
}