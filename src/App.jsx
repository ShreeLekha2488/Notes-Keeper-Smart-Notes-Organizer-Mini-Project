import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Archive from "./pages/Archive";
import Favourites from "./pages/Favourites";
import Pinned from "./pages/Pinned";
import Recents from "./pages/Recents";
import Tasks from "./pages/Tasks";
import Trash from "./pages/Trash";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import AIPage from "./pages/AIPage";

// ✅ ADDED (IMPORTANT FIX)
import ViewNote from "./pages/ViewNote";
import EditNote from "./pages/EditNote";

function App() {
  const location = useLocation();

  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  // 🔥 Re-check login whenever route changes
  useEffect(() => {
    setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
  }, [location]);

  return (
    <Routes>

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* ✅ MAIN PROTECTED ROUTES */}
      <Route
        path="/dashboard"
        element={
          isLoggedIn ? <Dashboard /> : <Navigate to="/login" />
        }
      />

      <Route
        path="/archive"
        element={
          isLoggedIn ? <Archive /> : <Navigate to="/login" />
        }
      />

      <Route
        path="/favourites"
        element={
          isLoggedIn ? <Favourites /> : <Navigate to="/login" />
        }
      />

      <Route
        path="/pinned"
        element={
          isLoggedIn ? <Pinned /> : <Navigate to="/login" />
        }
      />

      <Route
        path="/recents"
        element={
          isLoggedIn ? <Recents /> : <Navigate to="/login" />
        }
      />

      <Route
        path="/tasks"
        element={
          isLoggedIn ? <Tasks /> : <Navigate to="/login" />
        }
      />

      <Route
        path="/trash"
        element={
          isLoggedIn ? <Trash /> : <Navigate to="/login" />
        }
      />

      <Route
        path="/aichat"
        element={
          isLoggedIn ? <AIPage /> : <Navigate to="/login" />
        }
      />

      <Route
        path="/profile"
        element={
          isLoggedIn ? <Profile /> : <Navigate to="/login" />
        }
      />

      <Route
        path="/settings"
        element={
          isLoggedIn ? <Settings /> : <Navigate to="/login" />
        }
      />

      {/* ✅ ADDED NEW ROUTES (IMPORTANT FIX) */}
      <Route
        path="/view-note/:id"
        element={
          isLoggedIn ? <ViewNote /> : <Navigate to="/login" />
        }
      />

      <Route
        path="/edit-note/:id"
        element={
          isLoggedIn ? <EditNote /> : <Navigate to="/login" />
        }
      />

      {/* fallback */}
      <Route path="*" element={<Navigate to="/login" />} />

    </Routes>
  );
}

export default App;