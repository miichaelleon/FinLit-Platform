import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Landing.css";
import Logo from "../assets/Admin.png";

function Landing() {
    const [welcomeMessage] = useState("Welcome to FinLit Platform");
    const navigate = useNavigate();

    const handleGetStarted = () => {
        navigate("/login");
    };

    const handleCreateAccount = () => {
        navigate("/register");
    };

    const handleAboutUs = () => {
        navigate("/about");
    };

    return (
        <div className="home-page">
            <nav className="landing-nav">
                <div className="landing-logo-slot">
                    <img src={Logo} alt="FinLit Logo" className="landing-logo-img" />
                </div>
                <div className="landing-nav-links">
                    <a
                        className="nav-link-btn"
                        href="https://www.depts.ttu.edu/education/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        TTU Education
                    </a>
                    <a
                        className="nav-link-btn"
                        href="https://www.depts.ttu.edu/cs/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        TTU Computer Science
                    </a>
                    <button className="nav-link-btn" onClick={handleAboutUs}>About Us</button>
                    <button className="nav-link-btn" onClick={handleGetStarted}>Sign In</button>
                </div>
            </nav>

            <main className="landing-main">
                <div className="landing-hero">
                    <div className="landing-badge">Financial Literacy Platform</div>
                    <header className="home-header">
                        <h1>{welcomeMessage}</h1>
                    </header>
                    <section className="landing-body">
                        <p>
                            Learn personal finance, manage your budget, and build financial confidence
                            with curated lessons and tools.
                        </p>
                        <div className="home-actions">
                            <button className="primary-button" onClick={handleGetStarted}>
                                Get Started
                            </button>
                            <button className="secondary-button" onClick={handleCreateAccount}>
                                Create Account
                            </button>
                        </div>
                    </section>
                </div>

                <div className="landing-features">
                    <div className="feature-card">
                        <div className="feature-icon blue">📊</div>
                        <div className="feature-title">Budget Builder</div>
                        <div className="feature-desc">Build and track a monthly budget with guided step-by-step tools.</div>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon teal">⚖</div>
                        <div className="feature-title">Needs vs. Wants</div>
                        <div className="feature-desc">Learn to prioritise spending and make confident financial decisions.</div>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon amber">🏦</div>
                        <div className="feature-title">Banking Skills</div>
                        <div className="feature-desc">Practice real-world banking tasks in a safe, supported environment.</div>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default Landing;
