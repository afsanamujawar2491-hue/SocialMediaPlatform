import React from "react";
import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import { useNavigate } from "react-router-dom";
import "./Settings.css";

const Settings = () => {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <div className="settings-layout">
        <Sidebar />

        <div className="settings-page">
          <h2>Settings & Privacy</h2>

          <div className="setting-item" onClick={() => navigate("/settings/account")}>
            <span>Account Settings</span>
          </div>

          <div className="setting-item" onClick={() => navigate("/privacy")}>
            <span>Privacy</span>
          </div>

          <div className="setting-item" onClick={() => navigate("/help")}>
            <span>Help & Support</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Settings;