import React from "react";
import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import Post from "../../components/Post/Post";
import "./Profile.css";

const Profile = () => {
  return (
    <>
      <Navbar />

      <div className="profile-layout">
        <Sidebar />

        <div className="profile">
          {/* Cover */}
          <div className="profile-top">
            <img
              src="https://picsum.photos/1000/300"
              alt=""
              className="cover-img"
            />

            <img
              src="https://i.pravatar.cc/150"
              alt=""
              className="profile-pic"
            />
          </div>

          {/* Info */}
          <div className="profile-info">
            <h2>John Doe</h2>
            <p>Web Developer | React | Spring Boot</p>
          </div>

          {/* Posts */}
          <div className="profile-feed">
            <Post />
            <Post />
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;