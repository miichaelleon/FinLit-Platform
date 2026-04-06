import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (event) => {
        event.preventDefault();
        setError("");

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        console.log("Registration submitted", { firstName, lastName, email, password });
        // Add registration logic here
        navigate("/login");
    };

    return (
        <div style={containerStyle}>
            <div style={cardStyle}>
                <h1 style={titleStyle}>Create Account</h1>
                <form onSubmit={handleSubmit} style={formStyle}>
                    <div style={rowStyle}>
                        <label style={labelStyle}>
                            First Name
                            <input
                                type="text"
                                value={firstName}
                                onChange={(e) => setFirstName(e.target.value)}
                                required
                                style={inputStyle}
                                placeholder="John"
                            />
                        </label>
                        <label style={labelStyle}>
                            Last Name
                            <input
                                type="text"
                                value={lastName}
                                onChange={(e) => setLastName(e.target.value)}
                                required
                                style={inputStyle}
                                placeholder="Doe"
                            />
                        </label>
                    </div>
                    <label style={labelStyle}>
                        Email
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            style={inputStyle}
                            placeholder="john@example.com"
                        />
                    </label>
                    <label style={labelStyle}>
                        Password
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            style={inputStyle}
                            placeholder="Min. 8 characters"
                            minLength={8}
                        />
                    </label>
                    <label style={labelStyle}>
                        Confirm Password
                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                            style={inputStyle}
                            placeholder="Re-enter your password"
                        />
                    </label>
                    {error && <p style={errorStyle}>{error}</p>}
                    <button type="submit" style={buttonStyle} onClick={() => navigate("/home")}>
                        Create Account
                    </button>
                </form>
                <p style={footerStyle}>
                    Already have an account?{" "}
                    <span
                        onClick={() => navigate("/login")}
                        style={linkStyle}
                    >
                        Sign in
                    </span>
                </p>
            </div>
        </div>
    );
}

const containerStyle = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f4f7fb",
    padding: "20px",
};

const cardStyle = {
    width: "100%",
    maxWidth: "440px",
    padding: "32px",
    borderRadius: "12px",
    background: "#ffffff",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)",
};

const titleStyle = {
    marginBottom: "24px",
    fontSize: "28px",
    textAlign: "center",
};

const formStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
};

const rowStyle = {
    display: "flex",
    gap: "12px",
};

const labelStyle = {
    display: "flex",
    flexDirection: "column",
    fontSize: "14px",
    color: "#333",
    flex: 1,
};

const inputStyle = {
    marginTop: "8px",
    padding: "12px 14px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    fontSize: "14px",
};

const buttonStyle = {
    marginTop: "8px",
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    background: "#2563eb",
    color: "#fff",
    fontSize: "16px",
    cursor: "pointer",
};

const errorStyle = {
    margin: 0,
    fontSize: "13px",
    color: "#dc2626",
    textAlign: "center",
};

const footerStyle = {
    marginTop: "20px",
    textAlign: "center",
    fontSize: "14px",
    color: "#6b7280",
};

const linkStyle = {
    color: "#2563eb",
    cursor: "pointer",
    fontWeight: "500",
};
