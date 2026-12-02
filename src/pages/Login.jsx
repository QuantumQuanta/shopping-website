import { useState, useEffect } from "react";
import { Lock, User } from "lucide-react";
import { useAuth } from "../utilities/auth";
import { useNavigate, useLocation, Link } from "react-router-dom";
export default function Login() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const auth = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectPath = location.state?.path || "/";
  const validateUser = {
    user: "Quanta",
    pass: "quanta",
  };
  useEffect(() => {
    if (auth.user) {
      navigate(redirectPath, { replace: true });
    }
  }, [auth.user, navigate]);

  const handleLogin = () => {
    if (user === "Quanta" && pass === "quanta") {
      auth.login({ username: user });
      navigate(redirectPath, { replace: true });
    } else {
      alert("Wrong Credentials!💀");
    }
  };

  return (
    <div className="flex justify-center items-center h-[80vh] md:h-[90vh] font-[onest]">
      <div className="w-full p-8 bg-white h-auto md:h-fit lg:h-[30rem] w-[90%] sm:w-96 md:w-[448px] lg:w-[512px]">
        <h2 className="text-2xl font-bold text-center text-gray-500 mb-6">
          Login
        </h2>

        {/* Username */}
        <div className="relative w-full mb-4 rounded-lg bg-[#f4f3ee]">
          <input
            type="text"
            className="w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-200 text-gray-500"
            placeholder="Username"
            onChange={(e) => setUser(e.target.value)}
          />
          <User className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
        </div>

        {/* Password */}
        <div className="relative w-full mb-4 rounded-lg bg-[#f4f3ee]">
          <input
            type="password"
            className="w-full px-4 py-2  rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-200 text-gray-500"
            placeholder="Password"
            onChange={(e) => setPass(e.target.value)}
          />{" "}
          <Lock className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
        </div>

        {/* OR Separator */}
        {/* <div className="my-6 flex items-center">
          <hr className="flex-grow border-gray-300" />
          <span className="mx-4 text-gray-400 text-sm">OR</span>
          <hr className="flex-grow border-gray-300" />
        </div> */}

        {/* Phone Input */}
        {/* <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number
          </label>
          <div className="flex">
            <select className="px-3 py-2 border rounded-l-lg bg-gray-100 focus:outline-none">
              <option value="+91" selected>
                +91
              </option>
            </select>
            <input
              type="tel"
              className="w-full px-4 py-2 border border-l-0 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="9876543210"
            />
          </div>
        </div> */}

        {/* Buttons & Links */}
        <button
          className="w-full py-2 text-white font-semibold rounded-lg bg-[#5fa8d3] hover:bg-blue-700 transition mt-4 mb-10"
          onClick={handleLogin}
        >
          Login
        </button>

        <div className="flex justify-between text-sm px-2">
          <a href="#" className="text-[#084b83] hover:underline">
            Forgot Password?
          </a>
          <Link to='/signup' className="text-[#084b83] hover:underline">Signup</Link>
        </div>
      </div>
    </div>
  );
}
