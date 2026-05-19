// src/pages/Profile.jsx

import { useState } from "react";
import Sidebar from "../components/Sidebar";
import TopNavbar from "../components/TopNavbar";

function Profile() {

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  // PROFILE IMAGE

  const [profileImage, setProfileImage] = useState(
    localStorage.getItem("profileImage") || ""
  );

  // HANDLE IMAGE CHANGE

  const handleImageChange = (e) => {

    const file = e.target.files[0];

    const reader = new FileReader();

    reader.onloadend = () => {

      localStorage.setItem(
        "profileImage",
        reader.result
      );

      setProfileImage(reader.result);
    };

    if (file) {

      reader.readAsDataURL(file);
    }
  };

  // NOTES DATA

  const notes = JSON.parse(
    localStorage.getItem("notes")
  ) || [];

  // CALCULATIONS

  const totalNotes = notes.filter(
    (note) => note.deleted !== true
  ).length;

  const favouriteNotes = notes.filter(
    (note) => note.favourite === true
  ).length;

  const completedTasks = notes.filter(
    (note) => note.completed === true
  ).length;

  return (

    <div className="flex bg-gray-100 min-h-screen">

      {/* SIDEBAR */}

      <Sidebar />

      {/* MAIN CONTENT */}

      <div className="ml-[260px] w-full p-4">

        {/* TOP NAVBAR */}

        <TopNavbar />

        {/* PROFILE SECTION */}

        <div className="flex justify-center items-center py-6">

          <div className="bg-white w-full max-w-6xl rounded-3xl overflow-hidden shadow-2xl">

            {/* TOP BANNER */}

            <div className="h-[220px] bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 relative">

              <div className="absolute bottom-[-70px] left-10">

                <img
                  src={
                    profileImage ||
                    "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  }
                  alt="profile"
                  className="w-[150px] h-[150px] rounded-full border-4 border-white object-cover shadow-lg"
                />

              </div>

            </div>

            {/* PROFILE CONTENT */}

            <div className="pt-24 px-10 pb-10">

              {/* HEADER */}

              <div className="flex justify-between items-center flex-wrap gap-5">

                <div>

                  <h1 className="text-4xl font-bold text-gray-800">
                    {user?.name || "User"}
                  </h1>

                  <p className="text-gray-500 mt-2 text-lg">
                    Smart Notes Organizer User
                  </p>

                </div>

                {/* CHANGE PHOTO */}

                <label className="bg-blue-600 text-white px-6 py-3 rounded-xl cursor-pointer hover:bg-blue-700 transition">

                  Change Photo

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />

                </label>

              </div>

              {/* DETAILS SECTION */}

              <div className="grid md:grid-cols-2 gap-8 mt-10">

                {/* PERSONAL INFO */}

                <div className="bg-gray-100 p-6 rounded-2xl shadow">

                  <h2 className="text-2xl font-bold text-blue-600 mb-4">
                    Personal Information
                  </h2>

                  <div className="space-y-4 text-lg">

                    <p>
                      <span className="font-semibold">
                        Name:
                      </span>
                      {" "}
                      {user?.name}
                    </p>

                    <p>
                      <span className="font-semibold">
                        Email:
                      </span>
                      {" "}
                      {user?.email}
                    </p>

                    <p>
                      <span className="font-semibold">
                        Mobile:
                      </span>
                      {" "}
                      +91 9876543210
                    </p>

                  </div>

                </div>

                {/* ACCOUNT DETAILS */}

                <div className="bg-gray-100 p-6 rounded-2xl shadow">

                  <h2 className="text-2xl font-bold text-pink-600 mb-4">
                    Account Details
                  </h2>

                  <div className="space-y-4 text-lg">

                    <p>
                      <span className="font-semibold">
                        Notes Created:
                      </span>
                      {" "}
                      {totalNotes}
                    </p>

                    <p>
                      <span className="font-semibold">
                        Favourite Notes:
                      </span>
                      {" "}
                      {favouriteNotes}
                    </p>

                    <p>
                      <span className="font-semibold">
                        Tasks Completed:
                      </span>
                      {" "}
                      {completedTasks}
                    </p>

                  </div>

                </div>

              </div>

              {/* ABOUT SECTION */}

              <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-8 rounded-3xl mt-10 shadow-lg">

                <h2 className="text-3xl font-bold mb-4">
                  About Me
                </h2>

                <p className="text-lg leading-8">

                  I am using Notes Keeper — Smart Notes Organizer to
                  manage my daily tasks, important notes, study materials,
                  ideas, and work schedules efficiently.

                  This application helps organize notes with favourites,
                  recent activities, task management, and smart
                  categorization features.

                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;