import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Home from "../pages/Home/Home";
import Profile from "../pages/Profile/Profile";
import Friends from "../pages/Friends/Friends";
import Videos from "../pages/Videos/Videos";
import Marketplace from "../pages/Marketplace/Marketplace";
import Settings from "../pages/Settings/Settings";
import Privacy from "../pages/Privacy/Privacy";
import Help from "../pages/Help/Help";
import AccountSettings from "../pages/AccountSettings/AccountSettings";

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/friends" element={<Friends />} />
        <Route path="/videos" element={<Videos />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/help" element={<Help />} />
        <Route path="/settings/account" element={<AccountSettings />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;