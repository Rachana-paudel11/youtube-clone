import { Link } from "react-router-dom";


const VideoCard = ({ id, title, channel, views,thumbnail }) => {
  return (
    <Link to={`/video/${id}`}>
      <div className="rounded-lg overflow-hidden shadow cursor-pointer">

            <img
            src={thumbnail}
            alt={title}
            className="w-full h-40 object-cover"
            />

        <div className="p-3">
          <h3 className="font-semibold">{title}</h3>

          <p className="text-gray-600 text-sm">
            {channel}
          </p>

          <p className="text-gray-500 text-sm">
            {views}
          </p>
        </div>

      </div>
    </Link>
  );
};

export default VideoCard;