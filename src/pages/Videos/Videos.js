import React from "react";
import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import "./Videos.css";

const Videos = () => {
  const videos = [1, 2, 3, 4];

  return (
    <>
      <Navbar />

      <div className="videos-layout">
        <Sidebar />

        <div className="videos-page">
          <h2>Videos</h2>

          <div className="videos-grid">
            {videos.map((v) => (
              <div className="video-card" key={v}>
                <div className="video-thumbnail">▶</div>
                <h4>Video Title {v}</h4>
                <p>1.2K views • 2 days ago</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Videos;