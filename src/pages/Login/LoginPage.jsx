import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import api from "../../api/api";

import "./LoginPage.css";

function LoginPage({ cart }) {
  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response =
        await api.post(
          "/auth/login",
          {
            email,
            password
          }
        );

      localStorage.setItem(
        "token",
        response.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(
          response.data.user
        )
      );

      alert(
        "Login successful!"
      );

      navigate("/");

    } catch (error) {

      alert(
        error.response?.data
          ?.message ||
          "Login failed"
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <>
      <Navbar cart={cart} />

      <div className="login-page">

        <div className="login-card">

          <h1>
            Welcome Back
          </h1>

          <p>
            Sign in to your account.
          </p>

          <form
            onSubmit={
              handleLogin
            }
          >

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
              required
            />

            <button
              type="submit"
              className="login-btn"
              disabled={loading}
            >
              {loading
                ? "Logging in..."
                : "Login"}
            </button>

          </form>

          <p className="register-link">

            Don't have an account?

            <Link
              to="/register"
            >
              Register
            </Link>

          </p>

        </div>

      </div>

      <Footer />

    </>
  );
}

export default LoginPage;