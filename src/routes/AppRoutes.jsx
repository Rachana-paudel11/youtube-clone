import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import VideoDetail from "../pages/VideoDetail";
import About from "../Pages/About"
const AppRoutes = () => {
  return (
    <Routes>

      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/video/:id"
        element={<VideoDetail />}
      />

    </Routes>
  );
};

export default AppRoutes;