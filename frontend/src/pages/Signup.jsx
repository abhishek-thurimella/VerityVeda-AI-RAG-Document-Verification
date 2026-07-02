import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../firebase";

import logo from "../assets/logo/logo.png";
import bg from "../assets/login/login-bg.png";

export default function Signup() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignup = async () => {
  if (!fullName || !email || !password || !confirmPassword) {
    alert("Please fill all fields");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(
  auth,
  email,
  password
);

   await updateProfile(userCredential.user, {
  displayName: fullName,
});

    alert("Account created successfully!");
    navigate("/dashboard");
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

        {/* Inner Border */}
        <div className="absolute inset-8 border border-[#D9B37B] rounded-[28px]"></div>

        {/* Watermark */}
        <img
          src={logo}
          alt="logo"
          className="absolute inset-0 m-auto w-[280px] opacity-10"
        />

        <div className="relative z-10 px-16 py-16">

          {/* Heading */}
          <div className="text-center mb-10">
            <h1 className="text-[30px] font-bold text-black">
              Create Your
            </h1>

            <h2 className="text-[40px] font-bold text-[#0E5A4A] mt-2">
              Verification Workspace
            </h2>
          </div>

          {/* Form */}
          <div className="space-y-6">

            <div>
              <label className="block mb-2 text-[16px] font-medium">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full h-14 px-5 rounded-xl border border-[#CBB28B] bg-white"
              />
            </div>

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
                placeholder="Create password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-14 px-5 rounded-xl border border-[#CBB28B] bg-white"
              />
            </div>

            <div>
              <label className="block mb-2 text-[16px] font-medium">
                Confirm Password
              </label>
              <input
                type="password"
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full h-14 px-5 rounded-xl border border-[#CBB28B] bg-white"
              />
            </div>

          </div>

          {/* Button */}
          <div className="mt-8">
            <button
              onClick={handleSignup}
              className="w-full h-14 rounded-xl bg-[#0E5A4A] text-white text-[18px] font-semibold"
            >
              Create Account
            </button>
          </div>

          {/* Login */}
          <p className="text-center mt-8 text-[16px] text-[#555]">
            Already have an account?{" "}
            <Link to="/login" className="text-[#0E5A4A] font-semibold">
              Log In
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}