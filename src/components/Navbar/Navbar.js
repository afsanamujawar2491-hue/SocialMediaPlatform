import React, { useState, useContext } from "react";
import "./Navbar.css";
import { useNavigate } from "react-router-dom";
import { ThemeContext } from "../../context/ThemeContext";
import CreatePost from "../CreatePost/CreatePost"; // adjust path if needed

// Icons
import HomeIcon from "@mui/icons-material/Home";
import OndemandVideoIcon from "@mui/icons-material/OndemandVideo";
import StorefrontIcon from "@mui/icons-material/Storefront";
import GroupsIcon from "@mui/icons-material/Groups";

import AddIcon from "@mui/icons-material/Add";
import ChatIcon from "@mui/icons-material/Chat";
import NotificationsIcon from "@mui/icons-material/Notifications";

import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";

const Navbar = () => {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const [openPost, setOpenPost] = useState(false);

  return (
    <div className="navbar">
      {/* LEFT */}
      <div className="navbar-left">
        <h2 className="logo" onClick={() => navigate("/home")}>f</h2>

        <input
          type="text"
          placeholder="Search Facebook"
          className="search-input"
        />
      </div>

      {/* CENTER */}
      <div className="navbar-center">
        <div
          className={`nav-center-icon ${active === "home" ? "active" : ""}`}
          onClick={() => {
            setActive("home");
            navigate("/home");
          }}
        >
          <HomeIcon />
        </div>

        <div
          className={`nav-center-icon ${active === "video" ? "active" : ""}`}
          onClick={() => {setActive("video");
          navigate("/videos");}}
        >
          <OndemandVideoIcon />
        </div>

        <div
          className={`nav-center-icon ${active === "market" ? "active" : ""}`}
          onClick={() => {setActive("market");
          navigate("/marketplace");}}
        >
          <StorefrontIcon />
        </div>

        <div
          className={`nav-center-icon ${active === "groups" ? "active" : ""}`}
          onClick={() => {setActive("groups");
          navigate("/friends")}}
        >
          <GroupsIcon />
        </div>
      </div>

      {/* RIGHT */}
      <div className="navbar-right">
        <div className="nav-icon">
          <AddIcon />
        </div>

        <div className="nav-icon">
          <ChatIcon />
        </div>

        <div className="nav-icon notification">
          <NotificationsIcon />
          <span className="badge">3</span>
        </div>

        {/* 🌙 Dark Mode Toggle */}
        <div className="nav-icon" onClick={toggleTheme}>
          {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
        </div>

        {/* Profile */}
        <img
          src="https://i.pravatar.cc/40"
          alt="profile"
          className="profile-img"
          onClick={() => setMenuOpen(!menuOpen)}
        />

        {/* Dropdown */}
        {menuOpen && (
          <div className="dropdown">
            <div className="dropdown-header" onClick={() => navigate("/profile")}>
              <img src="https://i.pravatar.cc/40" alt="" />
              <span>John Doe</span>
            </div>

            <hr />

            <p onClick={() => navigate("/profile")}>My Profile</p>
            <p onClick={() => navigate("/settings")}>Settings & Privacy</p>
            <p onClick={() => navigate("/help")}>Help & Support</p>
            <p className="logout">Logout</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;