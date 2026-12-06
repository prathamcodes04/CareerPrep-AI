import { useState } from "react";
import { Link } from "react-router";
import "../style/landing.scss";

// ---- Edit these to match your project ----
const APP_NAME = "CareerPrep AI";
const LOGIN_PATH = "/login";
const REGISTER_PATH = "/register";
const DEMO_PATH = "/demo";
// ------------------------------------------

const features = [
  {
    title: "Match score for the job",
    text: "See how well your profile fits the job description and which skills you are missing.",
  },
  {
    title: "Technical questions",
    text: "Questions drawn from the exact skills and tools the role asks for.",
  },
  {
    title: "Behavioural questions",
    text: "The situations interviewers use to test teamwork and ownership, with guidance on how to answer.",
  },
  {
    title: "A preparation plan",
    text: "A clear strategy that focuses your time on your gaps, not on what you already know.",
  },
  {
    title: "Resume or a short description",
    text: "Upload a PDF or DOCX, or just describe your experience if you don't have a resume handy.",
  },
  {
    title: "Resume download",
    text: "Download a resume tailored to the job, ready to send with your application.",
  },
];

const steps = [
  { title: "Create your account", text: "Register in under a minute and log in any time." },
  {
    title: "Add the job and yourself",
    text: "Paste the job description, then upload your resume or write a quick self-description.",
  },
  {
    title: "Get your plan",
    text: "Your interview plan is ready in about 30 seconds, and saved so you can reopen it later.",
  },
];

export default function Landing() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div className="landing">
      {/* Header */}
      <header className="nav">
        <div className="nav__inner">
          <Link to="/" className="nav__brand" onClick={close}>
            <svg
              className="nav__mark"
              viewBox="0 0 32 32"
              width="32"
              height="32"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="cp-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#635bff" />
                  <stop offset="1" stopColor="#2998ff" />
                </linearGradient>
              </defs>
              <rect width="32" height="32" rx="9" fill="url(#cp-grad)" />
              <path
                d="M10 8h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-7l-5 4v-4a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3z"
                fill="#fff"
              />
              <path
                d="M12 15l3 3 5-6"
                fill="none"
                stroke="#635bff"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="nav__name">
              CareerPrep AI
            </span>
          </Link>

          <button
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="nav-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>

          <nav id="nav-menu" className={`nav__menu ${open ? "is-open" : ""}`}>
            <a href="#features" onClick={close}>Features</a>
            <a href="#how" onClick={close}>How it works</a>
            <div className="nav__actions">
              <Link to={LOGIN_PATH} className="btn btn--ghost" onClick={close}>
                Log in
              </Link>
              <Link to={REGISTER_PATH} className="btn btn--ghost" onClick={close}>
                Register
              </Link>
              <Link to={DEMO_PATH} className="btn btn--solid" onClick={close}>
                Create Free Plan
              </Link>
            </div>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero__copy">
            <h1>Walk into every interview with a plan.</h1>
            <p>
              Paste a job description and add your resume. {APP_NAME} builds a personalised
              interview plan with your match score, the technical and behavioural questions to
              expect, and what to work on first.
            </p>
            <div className="hero__cta">
              <Link to={REGISTER_PATH} className="btn btn--solid btn--lg">
                Create free account
              </Link>
              <Link to={LOGIN_PATH} className="btn btn--ghost btn--lg">
                I already have an account
              </Link>
            </div>
          </div>

          <figure className="report" aria-label="Example interview plan">
            <div className="report__head">
              <div>
                <span className="report__label">Interview plan</span>
                <h3>Senior Frontend Engineer</h3>
              </div>
              <div className="report__score">
                <strong>82%</strong>
                <span>Match score</span>
              </div>
            </div>

            <div className="report__block">
              <span className="report__label">Technical question</span>
              <p>How would you structure state management in a large React application?</p>
            </div>
            <div className="report__block">
              <span className="report__label">Behavioural question</span>
              <p>Tell me about a time you disagreed with a teammate on a technical decision.</p>
            </div>
            <div className="report__gap">
              <span className="report__label">Skill gap to work on</span>
              <p>TypeScript at scale. Review generics and how to type shared API responses.</p>
            </div>
          </figure>
        </section>

        <section id="features" className="section">
          <h2>What is in your interview plan</h2>
          <div className="features">
            {features.map((f) => (
              <article key={f.title} className="feature">
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="how" className="section section--tint">
          <h2>How it works</h2>
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="final">
          <h2>Your next interview starts with a plan.</h2>
          <Link to={REGISTER_PATH} className="btn btn--solid btn--lg">
            Create free account
          </Link>
        </section>
      </main>

      <footer className="footer">
        <span>
          © {new Date().getFullYear()} {APP_NAME}
        </span>
        <span className="footer__links">
          <Link to={LOGIN_PATH}>Log in</Link>
          <Link to={REGISTER_PATH}>Register</Link>
        </span>
      </footer>
    </div>
  );
}