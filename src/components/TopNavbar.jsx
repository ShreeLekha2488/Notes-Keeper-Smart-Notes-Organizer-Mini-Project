import { FaSignOutAlt } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

const TopNavbar = () => {

  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState({});

  // FETCH USER
  const fetchUser = () => {
    try {
      const savedUser = JSON.parse(localStorage.getItem("user"));

      if (savedUser) {
        setUser(savedUser);

        // ✅ FIX: ensure sync always
        localStorage.setItem("user", JSON.stringify(savedUser));
      } else {
        setUser({});
      }
    } catch (error) {
      console.error("Error parsing user:", error);
      setUser({});
    }
  };

  // REFRESH USER DATA WHEN PAGE CHANGES
  useEffect(() => {
    fetchUser();
  }, [location]);

  // SYNC STORAGE CHANGES
  useEffect(() => {
    const handleStorageChange = () => {
      fetchUser();
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  // INITIAL LOAD
  useEffect(() => {
    fetchUser();
  }, []);

  // LOGOUT
  const handleLogout = () => {
    try {
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("token");

      setUser({});

      window.location.replace("/login");

    } catch (error) {
      console.error("Logout failed:", error);
      window.location.href = "/login";
    }
  };

  return (
    <div className="w-full bg-white border border-gray-200 rounded-3xl px-3 py-2 flex justify-between items-center shadow-sm mb-6 min-h-[75px]">

      {/* LEFT SECTION */}
      <div className="flex flex-col">

        <h1 className="text-2xl font-bold text-gray-900 leading-tight">
          Welcome Back,
          <span className="ml-2 text-gray-700 text-3xl font-bold">
            {user?.username || "User"}
          </span>
        </h1>

        <p className="text-xs text-gray-500 mt-1">
          Manage your smart notes professionally
        </p>

      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-4">

        {/* PROFILE CARD */}
        <div
          onClick={() => navigate("/profile")}
          className="flex items-center gap-3 cursor-pointer bg-gray-50 hover:bg-gray-100 px-4 py-1.5 rounded-2xl transition duration-300"
        >

          <img
            src={
              user?.profileImage ||
              localStorage.getItem("profileImage") ||
              "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            }
            alt="Profile"
            className="w-10 h-10 rounded-full object-cover border-2 border-gray-300"
          />

          <div className="flex flex-col">
            <h3 className="text-base font-semibold text-gray-800 leading-tight">
              {user?.username || "User"}
            </h3>

            <p className="text-[10px] text-gray-500 mt-0.5">
              Note Keeper User
            </p>
          </div>

        </div>

        {/* LOGOUT BUTTON */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-black hover:bg-gray-900 text-white px-6 py-2 rounded-2xl text-sm transition duration-300"
        >
          <FaSignOutAlt className="text-sm" />
          Logout
        </button>

      </div>
    </div>
  );
};

export default TopNavbar;