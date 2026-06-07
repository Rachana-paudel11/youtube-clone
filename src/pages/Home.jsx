import Sidebar from "../components/Sidebar";
import VideoCard from "../components/VideoCard";
import { videos } from "../data/videos";
import { useMemo } from "react";

const Home = ({ searchTerm, isSidebarOpen }) => {

  const filteredVideos = useMemo(() => {
    return videos.filter((video) =>
      video.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className="flex">

      <Sidebar isSidebarOpen={isSidebarOpen} />

      <div className="flex-1 p-5">

        <h1 className="text-2xl font-bold mb-5">
          Recommended Videos
        </h1>

        <div className="grid grid-cols-3 gap-5">

          {filteredVideos.map((video) => (
            <VideoCard
              key={video.id}
              id={video.id}
              title={video.title}
              channel={video.channel}
              views={video.views}
              thumbnail={video.thumbnail}
            />
          ))}

        </div>

      </div>

    </div>
  );
};

export default Home;