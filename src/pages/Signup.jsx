import React from "react";
import { useState } from "react";
import { Lock, Mail, User } from "lucide-react";
import { Link } from "react-router-dom";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [cpass, setCPass] = useState("");
  // const [first, setfirst] = useState(second)
  const handleSignup = () => {
    if (name.trim() && email.trim() && pass.trim() && cpass.trim()) {
      if (pass === cpass) {
        console.log(`Name:${name}, Email:${email} , Pass:${pass}`);
      } else {
        alert("Passwords Mismatch!💀");
      }
    }
  };
  return (
    <div className="flex justify-center items-center h-[80vh] md:h-[90vh] font-[onest]">
      <div className="w-full p-8 bg-white h-auto md:h-fit lg:h-[30rem] w-[90%] sm:w-96 md:w-[448px] lg:w-[512px]">
        <h2 className="text-2xl font-bold text-center text-gray-500 mb-6">
          Signup
        </h2>

        {/* Name */}
        <div className="relative w-full mb-4 rounded-lg bg-[#f4f3ee]">
          <input
            type="text"
            className="w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-200"
            placeholder="Name"
            onChange={(e) => setName(e.target.value)}
          />
          <User className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
        </div>

        {/* Email */}
        <div className="relative w-full mb-4 rounded-lg bg-[#f4f3ee]">
          <input
            type="email"
            className="w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-200"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />
          <Mail className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
        </div>

        {/* Password */}
        <div className="relative w-full mb-4 rounded-lg bg-[#f4f3ee]">
          <input
            type="password"
            className="w-full px-4 py-2  rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-200"
            placeholder="Password"
            onChange={(e) => setPass(e.target.value)}
          />
          <Lock className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
        </div>

        {/*Confirm Password */}
        <div className="relative w-full mb-4 rounded-lg bg-[#f4f3ee]">
          <input
            type="password"
            className="w-full px-4 py-2  rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-200"
            placeholder="Confirm Password"
            onChange={(e) => setCPass(e.target.value)}
          />
          <Lock className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
        </div>

        {/* Buttons & Links */}
        <button
          className="w-full py-2 text-white font-semibold rounded-lg bg-[#5fa8d3] hover:bg-blue-700 transition mt-4 mb-10"
          onClick={handleSignup}
        >
          Signup
        </button>

        <div className="flex justify-center text-sm px-2">
          <Link to='/login' className="text-[#084b83] hover:underline">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Signup;
