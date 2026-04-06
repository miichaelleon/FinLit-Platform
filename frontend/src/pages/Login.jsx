import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Login.css";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = (event) => {
        event.preventDefault();
        console.log("Login submitted", { email, password });
        // Add authentication logic here
    };

    return (
        <div className="login-page" style={containerStyle}>
            <div className="login-card" style={cardStyle}>
                <h1 style={titleStyle}>Login</h1>
                <form onSubmit={handleSubmit} style={formStyle}>
                    <label style={labelStyle}>
                        Email
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            style={inputStyle}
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
                        />
                    </label>
                    <button type="submit" style={buttonStyle} onClick = {() => navigate("/home")}>
                        Sign In
                    </button>
                </form>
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
    maxWidth: "400px",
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

const labelStyle = {
    display: "flex",
    flexDirection: "column",
    fontSize: "14px",
    color: "#333",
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