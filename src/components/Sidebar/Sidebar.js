import React from "react";
import "./Sidebar.css";
import { useNavigate, useLocation } from "react-router-dom";

// Icons
import PersonIcon from "@mui/icons-material/Person";
import FeedIcon from "@mui/icons-material/DynamicFeed";
import GroupIcon from "@mui/icons-material/Group";
import SmartDisplayIcon from "@mui/icons-material/SmartDisplay";
import StorefrontIcon from "@mui/icons-material/Storefront";
import SettingsIcon from "@mui/icons-material/Settings";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menu = [
    { name: "Feed", icon: <FeedIcon />, path: "/home" },
    { name: "Friends", icon: <GroupIcon />, path: "/friends" },
    { name: "Videos", icon: <SmartDisplayIcon />, path: "/videos" },
    { name: "Marketplace", icon: <StorefrontIcon />, path: "/marketplace" },
    { name: "Settings", icon: <SettingsIcon />, path: "/settings" },
  ];

  return (
    <div className="sidebar">
      
      {/* 🔥 PROFILE CARD */}
      <div
        className="sidebar-profile"
        onClick={() => navigate("/profile")}
      >
        <img
          src="https://i.pravatar.cc/40"
          alt="user"
          className="profile-img"
        />
        <span className="profile-name">John Doe</span>
      </div>

      {/* MENU */}
      {menu.map((item, index) => (
        <div
          key={index}
          className={`sidebar-item ${
            location.pathname === item.path ? "active" : ""
          }`}
          onClick={() => item.path !== "#" && navigate(item.path)}
        >
          <span className="icon">{item.icon}</span>
          <span className="text">{item.name}</span>
        </div>
      ))}
    </div>
  );
};

export default Sidebar;