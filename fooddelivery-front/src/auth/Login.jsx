import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";
import "./login.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post("/auth/login", { email, password });

            const role = res.data.role.startsWith("ROLE_")
                ? res.data.role
                : `ROLE_${res.data.role}`;

            localStorage.setItem("token", res.data.token);
            localStorage.setItem("role", role);

            // redirect based on role
            if (role === "ROLE_ADMIN") navigate("/admin/dashboard");
            else if (role === "ROLE_DELIVERY") navigate("/delivery/orders");
            else navigate("/");

        } catch {
            alert("Invalid credentials");
        }
    };

    return (
        <div className="login-page-full">
            {/* HERO CONTENT */}
            <div className="login-hero-overlay">
                <div className="hero-text">
                    <span className="brand">ZAIKA</span>
                    <h1>
                        Crave<br />
                        Order<br />
                        & Enjoy
                    </h1>
                    <p>
                        Fresh food, lightning-fast delivery and your favorite restaurants —
                        all in one place.
                    </p>
                </div>

                {/* LOGIN CARD */}
                <form className="login-glass-card" onSubmit={submit}>
                    <h2>Login</h2>
                    <p>Enter your credentials to continue</p>

                    <input
                        type="email"
                        placeholder="Email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit">Login</button>

                    <p className="register-text">
                        New to CRAVE? <Link to="/register">Create an account</Link>
                    </p>
                </form>
            </div>
        </div>
    );

}

export default Login;
