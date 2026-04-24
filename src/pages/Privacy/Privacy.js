import React from "react";
import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import "./Privacy.css";

const Privacy = () => {
  return (
    <>
      <Navbar />

      <div className="privacy-layout">
        <Sidebar />

        <div className="privacy-page">
          <h2>Privacy Settings</h2>

          <div className="privacy-item">
            <span>Who can see your posts?</span>
            <button>Edit</button>
          </div>

          <div className="privacy-item">
            <span>Who can send friend requests?</span>
            <button>Edit</button>
          </div>

          <div className="privacy-item">
            <span>Block users</span>
            <button>Manage</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Privacy;