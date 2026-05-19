// src/components/Sidebar.jsx

import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import logo from "../assets/logo.png";

const Sidebar = () => {

  const location = useLocation();

  const navigate = useNavigate();

  // LOGOUT
  const logout = () => {

    localStorage.removeItem("user");

    localStorage.removeItem("isLoggedIn");

    localStorage.removeItem("token");

    navigate("/login", {
      replace: true,
    });
  };

  // MENU ITEMS
  const menus = [

    ["Dashboard", "/dashboard"],

    ["Archive", "/archive"],

    ["Favourites", "/favourites"],

    ["Pinned", "/pinned"],

    ["Recents", "/recents"],

    ["Tasks", "/tasks"],

    ["Trash", "/trash"],

    ["Profile", "/profile"],

    ["Settings", "/settings"],
  ];

  return (

    <div className="w-[220px] bg-zinc-500 text-white h-screen fixed left-0 top-0 flex flex-col overflow-y-auto">

      {/* LOGO */}
      <div className="flex flex-col items-center p-5 border-b border-zinc-700">

        <img
          src={logo}
          alt="logo"
          className="w-20 h-20 object-cover rounded-full mb-3 border-2 border-white"
        />

        <h1 className="text-2xl font-bold">

          Notes Keeper

        </h1>

      </div>

      {/* MENU */}
      <div className="flex flex-col gap-3 p-5 flex-1">

        {menus.map((menu) => (

          <Link
            key={menu[0]}
            to={menu[1]}
            className={`p-3 rounded-lg transition duration-300 ${
              location.pathname === menu[1]
                ? "bg-blue-500"
                : "bg-zinc-600 hover:bg-zinc-700"
            }`}
          >

            {menu[0]}

          </Link>

        ))}

        {/* AI CHAT BUTTON */}
        <button
          onClick={() => {

            localStorage.setItem(
              "openAI",
              "true"
            );

            navigate("/dashboard");
          }}
          className="p-3 rounded-lg bg-purple-600 hover:bg-purple-700 transition duration-300 text-left"
        >

          AI Chat

        </button>

      </div>

      {/* LOGOUT */}
      <div className="p-5">

        <button
          onClick={logout}
          className="bg-red-600 hover:bg-red-700 transition duration-300 w-full py-3 rounded-lg"
        >

          Logout

        </button>

      </div>

    </div>
  );
};

export default Sidebar;