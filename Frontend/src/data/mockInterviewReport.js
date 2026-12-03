export const mockInterviewReport = {
  "matchScore": 88,
  "technicalQuestions": [
    {
      "question": "How did you handle state management and prevent prop drilling in your JobConnect project built with React.js?",
      "intention": "To assess the candidate's understanding of React state management and component architecture.",
      "answer": "Explain how you utilized React's built-in hooks like useContext or Redux Toolkit as listed in your resume to manage global states such as user authentication and profile data. Mention how this approach avoids prop drilling and keeps components clean. Discuss a specific scenario where centralized state improved the performance or readability of JobConnect."
    },
    {
      "question": "Can you explain how you secured the RESTful APIs in your E-Commerce application using JWT authentication?",
      "intention": "To verify practical knowledge of web security, authentication flows, and token handling.",
      "answer": "Describe the login flow where the user credentials are validated, and a JSON Web Token is generated and returned to the client. Explain how subsequent requests include this token in the HTTP headers and how middleware on the Express.js backend verifies the token before granting access to protected routes. Mention handling token expiration and securing sensitive passwords with bcrypt."
    },
    {
      "question": "What database indexing strategies would you apply in MongoDB for the search and filtering features in your JobConnect portal?",
      "intention": "To evaluate database design and optimization skills for handling high-volume queries.",
      "answer": "Explain that fields frequently used in search queries, such as job titles, locations, and skills, should have single-field or compound indexes in MongoDB. Discuss how indexes speed up read operations and reduce collection scans. Mention that you would analyze query performance using explain() to ensure optimal retrieval times."
    },
    {
      "question": "How did you manage rate limiting and error handling when integrating Google's Gemini API in your AI Resume Analyzer?",
      "intention": "To test integration skills with third-party AI APIs and resilience in backend services.",
      "answer": "Explain that you implemented try-catch blocks and robust error handling on the Express.js backend to gracefully handle API failures or invalid responses from the Gemini API. Discuss how you structured the prompt engineering to get consistent, structured JSON feedback. Mention adding validation on the uploaded resume data before sending it to the external API."
    },
    {
      "question": "What is the event loop in Node.js, and how does asynchronous programming impact the scalability of your backend applications?",
      "intention": "To gauge core Node.js fundamentals and understanding of non-blocking I/O operations.",
      "answer": "Define the Node.js event loop as the mechanism that handles asynchronous callbacks and non-blocking I/O operations despite JavaScript being single-threaded. Explain that using asynchronous methods for database queries and file handling prevents the main thread from blocking, allowing the server to handle multiple concurrent requests efficiently. Provide an example from your internship or projects where asynchronous code improved performance."
    }
  ],
  "behavioralQuestions": [
    {
      "question": "Describe a time when you had a disagreement with a team member during your internship at TechNova Solutions. How did you resolve it?",
      "intention": "To evaluate teamwork, conflict resolution, and professional communication skills.",
      "answer": "Use the STAR method: Situation (disagreed on code structure or implementation approach), Task (needed to finalize a feature component efficiently), Action (listened to their perspective, compared technical pros and cons objectively, and discussed it calmly in a code review meeting), and Result (reached a consensus on the best approach, delivered the feature on time, and improved team collaboration)."    },
    {
      "question": "Tell me about a time when a project feature or a piece of code failed unexpectedly. How did you handle it?",
      "intention": "To assess resilience, problem-solving under pressure, and learning from failure.",
      "answer": "Use the STAR method: Situation (an API integration or database query failed during testing in one of your projects), Task (needed to debug and fix the issue quickly before a deadline), Action (isolated the bug using console logs and Postman, researched the error documentation, and refactored the code), and Result (successfully resolved the bug, added proper error handling to prevent future failures, and learned valuable debugging techniques)."
    },
    {
      "question": "Give an example of a time when you took complete ownership of a challenging task beyond your initial responsibilities.",
      "intention": "To measure accountability, initiative, and ownership mindset.",
      "answer": "Use the STAR method: Situation (during your full-stack internship, documentation or a specific testing task was pending), Task (recognized that the team needed better API documentation for seamless integration), Action (took the initiative to document all REST endpoints using Postman and Swagger without being asked), and Result (helped onboard other developers faster, reducing integration friction and demonstrating strong ownership)."
    }
  ],
  "skillGaps": [
    {
      "skill": "TypeScript",
      "severity": "medium"
    },
    {
      "skill": "Docker and CI/CD pipelines",
      "severity": "medium"
    },
    {
      "skill": "Advanced AWS Cloud Services",
      "severity": "low"
    }
  ],
  "preparationPlan": [
    {
      "day": 1,
      "focus": "TypeScript Fundamentals",
      "tasks": [
        "Learn basic types, interfaces, and types vs interfaces in TypeScript",
        "Practice converting a small JavaScript React component into TypeScript",
        "Understand generics and utility types in TypeScript"
      ]
    },
    {
      "day": 2,
      "focus": "Docker and Containerization",
      "tasks": [
        "Learn core Docker concepts including images, containers, and Dockerfiles",
        "Write a Dockerfile for a Node.js and Express backend application",
        "Use Docker Compose to run a Node.js app and MongoDB together"
      ]
    },
    {
      "day": 3,
      "focus": "Advanced Backend & Database Optimization",
      "tasks": [
        "Review Node.js event loop, streams, and performance optimization",
        "Study MongoDB indexing, aggregation pipelines, and schema design",
        "Practice optimizing slow database queries and REST API endpoints"
      ]
    },
    {
      "day": 4,
      "focus": "System Design & Scalability Basics",
      "tasks": [
        "Learn fundamentals of scalable web architecture and load balancing",
        "Study caching strategies using Redis for Node.js applications",
        "Review JWT authentication security best practices and token storage"
      ]
    },
    {
      "day": 5,
      "focus": "Data Structures & Algorithms Revision",
      "tasks": [
        "Revise core DSA topics including arrays, strings, hash maps, and two pointers",
        "Solve 3 medium-level coding problems on LeetCode",
        "Practice common algorithmic patterns frequently asked in interviews"
      ]
    },
    {
      "day": 6,
      "focus": "Project Deep Dive & Behavioral Prep",
      "tasks": [
        "Prepare detailed architecture explanations for JobConnect and AI Resume Analyzer",
        "Draft STAR method responses for teamwork, failure, and ownership questions",
        "Review resume bullet points to ensure precise articulation of your impact"
      ]
    },
    {
      "day": 7,
      "focus": "Mock Interview & Final Review",
      "tasks": [
        "Conduct a full mock technical interview focusing on React and Node.js",
        "Review common HR questions and formulate questions to ask the interviewer",
        "Do a final check of system setup, audio/video, and relax before the interview"
      ]
    }
  ],
  "title": "Full Stack Software Developer"
}
