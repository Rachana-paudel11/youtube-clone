import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Shorts from "../pages/Shorts";
import Library from "../pages/Library";
import VideoDetail from "../pages/VideoDetail";

const AppRoutes = ({ searchTerm, isSidebarOpen }) => {
  return (
    <Routes>

        {/* FILTER VIDEOS BASED ON searchTerm */}
      <Route path="/" element={<Home searchTerm={searchTerm} isSidebarOpen={isSidebarOpen} />} />

      <Route path="/shorts" element={<Shorts  isSidebarOpen={isSidebarOpen}/>} />


      <Route path="/library" element={<Library />} />
      <Route path="/history" element={<History />} />

      <Route path="/video/:id" element={<VideoDetail />} />
    </Routes>
  );
};

export default AppRoutes;