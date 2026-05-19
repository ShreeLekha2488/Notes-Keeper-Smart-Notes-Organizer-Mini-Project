import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import TopNavbar from "../components/TopNavbar";
import toast from "react-hot-toast";

const Settings = () => {

  const [user, setUser] = useState({});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // LOAD USER
  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user")) || {};
    setUser(savedUser);
    setName(savedUser.username || "");
    setEmail(savedUser.email || "");
  }, []);

  // SAVE PROFILE
  const handleSave = () => {

    const updatedUser = {
      ...user,
      username: name,
      email: email,
    };

    localStorage.setItem("user", JSON.stringify(updatedUser));

    setUser(updatedUser);

    toast.success("Profile Updated Successfully");
  };

  // RESET SETTINGS
  const handleReset = () => {

    localStorage.removeItem("user");

    setUser({});
    setName("");
    setEmail("");

    toast.success("Settings Reset");
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">

      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <div className="ml-[260px] w-full p-6">

        {/* TOP NAVBAR */}
        <TopNavbar />

        {/* HEADER */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800">
            Settings
          </h1>
          <p className="text-gray-500 mt-1">
            Manage your account preferences
          </p>
        </div>

        {/* SETTINGS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* PROFILE SETTINGS */}
          <div className="bg-white p-6 rounded-2xl shadow-md">

            <h2 className="text-xl font-semibold mb-4">
              Profile Settings
            </h2>

            <div className="space-y-4">

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Username"
                className="w-full p-3 border rounded-xl"
              />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="w-full p-3 border rounded-xl"
              />

              <button
                onClick={handleSave}
                className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700"
              >
                Save Changes
              </button>

            </div>
          </div>

          {/* ACCOUNT INFO */}
          <div className="bg-white p-6 rounded-2xl shadow-md">

            <h2 className="text-xl font-semibold mb-4">
              Account Info
            </h2>

            <div className="space-y-3 text-gray-700">

              <p>
                <span className="font-semibold">Username:</span>{" "}
                {user.username || "Not set"}
              </p>

              <p>
                <span className="font-semibold">Email:</span>{" "}
                {user.email || "Not set"}
              </p>

              <p>
                <span className="font-semibold">Status:</span>{" "}
                Active
              </p>

            </div>

          </div>

          {/* DANGER ZONE */}
          <div className="bg-white p-6 rounded-2xl shadow-md md:col-span-2">

            <h2 className="text-xl font-semibold text-red-600 mb-4">
              Danger Zone
            </h2>

            <p className="text-gray-500 mb-4">
              This will reset your profile data from localStorage.
            </p>

            <button
              onClick={handleReset}
              className="bg-red-600 text-white px-6 py-3 rounded-xl hover:bg-red-700"
            >
              Reset Settings
            </button>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Settings;