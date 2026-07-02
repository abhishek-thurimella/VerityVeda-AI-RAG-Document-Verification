import {
  signInWithPopup,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
} from "firebase/auth";

import { auth, provider } from "../firebase";
import logo from "../assets/logo/logo.png";
import bg from "../assets/login/login-bg.png";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, provider);
      navigate("/dashboard");
    } catch (error) {
      console.log(error);
    }
  };

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Fill all fields");
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login successful!");
      navigate("/dashboard");
    } catch (error) {
      alert(error.message);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      alert("Enter your email first");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      alert("Reset link sent!");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="absolute inset-0 bg-black/5"></div>

      <div className="relative z-10 w-[700px] bg-[#F9F4E9]/95 border-[4px] border-[#C79A52] rounded-[36px] shadow-[0_35px_90px_rgba(0,0,0,0.18)] overflow-hidden">

        <div className="absolute inset-8 border border-[#D9B37B] rounded-[28px]"></div>

        <img
          src={logo}
          alt="logo"
          className="absolute inset-0 m-auto w-[280px] opacity-10"
        />

        <div className="relative z-10 px-16 py-16">

          <div className="text-center mb-10">
            <h1 className="text-[30px] font-bold text-black">
              Log In to Your
            </h1>

            <h2 className="text-[40px] font-bold text-[#0E5A4A] mt-2">
              Verification Workspace
            </h2>
          </div>

          <div className="space-y-6">

            <div>
              <label className="block mb-2 text-[16px] font-medium">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-14 px-5 rounded-xl border border-[#CBB28B] bg-white"
              />
            </div>

            <div>
              <label className="block mb-2 text-[16px] font-medium">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-14 px-5 rounded-xl border border-[#CBB28B] bg-white"
              />
            </div>

          </div>

          <div className="flex justify-end mt-4 mb-8">
            <button
              onClick={handleForgotPassword}
              className="text-sm text-gray-600"
            >
              Forgot Password?
            </button>
          </div>

          <div className="space-y-4">
            <button
              onClick={handleGoogleLogin}
              className="w-full h-14 rounded-xl bg-white border border-gray-300"
            >
              Continue with Google
            </button>

            <button
              onClick={handleLogin}
              className="w-full h-14 rounded-xl bg-[#0E5A4A] text-white font-semibold"
            >
              Log In to VerityVeda
            </button>
          </div>

          <p className="text-center mt-8 text-[16px] text-[#555]">
            New to VerityVeda?{" "}
            <Link to="/signup" className="text-[#0E5A4A] font-semibold">
              Sign Up
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}