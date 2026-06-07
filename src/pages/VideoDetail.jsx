import { useParams } from "react-router-dom";

const VideoDetail = () => {
    // useParams() tells us which ID was requested.
  const { id } = useParams();

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold">
        Video Detail Page
      </h1>

      <p className="mt-4">
        Video ID: {id}
      </p>

    </div>
  );
};

export default VideoDetail;