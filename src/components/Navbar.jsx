import { NavLink } from "react-router-dom";
import { Home, ShoppingCart, User, Heart, Lock, ShoppingBasket, ShoppingCartIcon } from "lucide-react"; // Icons from lucide-react
import { useAuth } from "../utilities/auth";

export default function Navbar() {
  const auth = useAuth();
  return (
    <nav className="fixed bottom-0 left-0 w-full bg-transparent backdrop-blur-sm z-50">
      <div className="flex justify-around items-center py-2 border-t border-gray-300 bg-white/20">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex flex-col items-center text-sm font-medium font-[onest] ${
              isActive ? "font-bold text-[#084b83]" : "text-[#5fa8d3]"
            }`
          }
        >
          <Home className="w-5 h-5 mb-1" />
          Home
        </NavLink>

        <NavLink
          to="/product"
          className={({ isActive }) =>
            `flex flex-col items-center text-sm font-medium font-[onest] ${
              isActive ? "font-bold text-[#084b83]" : "text-[#5fa8d3]"
            }`
          }
        >
          <Heart className="w-5 h-5 mb-1" />
          Products
        </NavLink>
        <NavLink
          to="/cart"
          className={({ isActive }) =>
            `flex flex-col items-center text-sm font-medium font-[onest] ${
              isActive ? "font-bold text-[#084b83]" : "text-[#5fa8d3]"
            }`
          }
        >
          <ShoppingCartIcon className="w-5 h-5 mb-1" />
          Cart
        </NavLink>

        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `flex flex-col items-center text-sm font-medium font-[onest] ${
              isActive ? "font-bold text-[#084b83]" : "text-[#5fa8d3]"
            }`
          }
        >
          <User className="w-5 h-5 mb-1" />
          Profile
        </NavLink>
        {!auth.user && (
          <NavLink
            to="/login"
            className={({ isActive }) =>
              `flex flex-col items-center text-sm font-medium font-[onest] ${
                isActive
                  ? "font-bold text-[#084b83]"
                  : "text-[#5fa8d3]"
              }`
            }
          >
            <Lock className="w-5 h-5 mb-1" />
            Login
          </NavLink>
        )}
      </div>
    </nav>
  );
}
