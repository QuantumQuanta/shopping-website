import React from "react";
import { useAuth } from "../utilities/auth";
import { useNavigate } from "react-router-dom";

function Profile() {
  const auth = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => {
    auth.logout();
    navigate("/");
  };
  return (
    <div>
      <div className="w-full flex justify-between px-1 py-2">
        <h1>Welcome{auth.user?.username}</h1>
        <button
          onClick={handleLogout}
          className="md:w-32 sm:w-24 flex items-center justify-center gap-2 px-4 py-3 bg-red-600 text-white text-base font-semibold rounded-xl shadow-sm hover:bg-red-700 transition active:scale-95"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 002 2h3m-5-16h3a2 2 0 012 2v1"
            />
          </svg>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Profile;
