
import { useState } from "react";
import "../../demo/style/demo.scss"
import { joinWaitlist } from "../services/demo.api";

function Demo() {
    const [email, setEmail] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async(e) => {
        e.preventDefault();

        // check empty email
        if (!email.trim()) {
            setError("Please enter your email address.");
            return;
        }

        // validate email format
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError("Please enter a valid email address.");
            return;
        }

        // loading state enabled
        setError("");
        setIsSubmitting(true);

        try {
            const normalizedEmail = email.trim();
            await joinWaitlist(normalizedEmail);
            setEmail(normalizedEmail);
            setSubmitted(true);
        } catch (requestError) {
            setError(
                requestError.response?.data?.message ||
                "Unable to join the waitlist right now. Please try again."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className="demo-page">
            <div className="demo-glow demo-glow-one"></div>
            <div className="demo-glow demo-glow-two"></div>

            <nav className="demo-nav">
                <a href="/" className="demo-logo">
                    <span className="logo-icon">C</span>
                    <span>CareerPrep<span className="logo-highlight">AI</span></span>
                </a>

                <span className="launch-badge">
                    <span className="status-dot"></span>
                    Launching soon
                </span>
            </nav>

            <section className="demo-content">
                <div className="demo-tag">
                    <span>✦</span> THE FUTURE OF INTERVIEW PREPARATION
                </div>

                <h1>
                    Your next career move
                    <span> starts here.</span>
                </h1>

                <p className="demo-description">
                    We're building a smarter way to prepare for your dream job.
                    Get AI-powered interview insights, personalized questions,
                    and resume feedback — all in one place.
                </p>

                <div className="demo-features">
                    <div className="feature-item">
                        <span className="feature-icon">✧</span>
                        <span>AI-powered interview reports</span>
                    </div>

                    <div className="feature-item">
                        <span className="feature-icon">⌁</span>
                        <span>Personalized preparation plans</span>
                    </div>

                    <div className="feature-item">
                        <span className="feature-icon">◈</span>
                        <span>Smart resume analysis</span>
                    </div>
                </div>

                <div className="waitlist-card">
                    {!submitted ? (
                        <>
                            <div className="waitlist-heading">
                                <h2>Be the first to know.</h2>
                                <p>
                                    Join the waitlist and get notified when
                                    CareerPrep-AI goes live.
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} noValidate>
                                <div className="email-input-wrapper">
                                    <span className="email-icon">✉</span>

                                    <input
                                        type="email"
                                        autoComplete="email"
                                        required
                                        placeholder="Enter your email address"
                                        value={email}
                                        aria-invalid={Boolean(error)}
                                        aria-describedby={error ? "waitlist-error" : undefined}
                                        onChange={(e) => {
                                            setEmail(e.target.value);
                                            setError("");
                                        }}
                                    />

                                    <button type="submit" disabled={isSubmitting}>
                                        {isSubmitting ? "Joining..." : <>Join waitlist <span>→</span></>}
                                    </button>
                                </div>

                                {error && (
                                    <p className="form-error" id="waitlist-error" role="alert">{error}</p>
                                )}
                            </form>

                            <p className="privacy-note">
                                🔒 No spam. Just launch updates and early access.
                            </p>
                        </>
                    ) : (
                        <div className="success-message">
                            <div className="success-icon">✓</div>
                            <h2>You're on the list!</h2>
                            <p>
                                Thanks for your interest. We'll notify you
                                when CareerPrep-AI is ready.
                            </p>
                            <span>{email}</span>
                        </div>
                    )}
                </div>

                <div className="demo-footer">
                    <span>Built for your next opportunity.</span>
                    <span>© 2026 CareerPrep-AI</span>
                </div>
            </section>
        </main>
    );
}

export default Demo;
