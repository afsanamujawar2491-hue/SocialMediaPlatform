import React, { useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import "./AccountSettings.css";

const AccountSettings = () => {
  const [form, setForm] = useState({
    name: "John Doe",
    email: "john@gmail.com",
    phone: "9876543210",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    alert("Saved successfully (connect backend later)");
  };

  return (
    <>
      <Navbar />

      <div className="account-layout">
        <Sidebar />

        <div className="account-page">
          <h2>Account Settings</h2>

          {/* PROFILE INFO */}
          <div className="account-card">
            <h3>Profile Info</h3>

            <label>Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
            />

            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
            />

            <label>Phone</label>
            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
            />
          </div>

          {/* PASSWORD */}
          <div className="account-card">
            <h3>Change Password</h3>

            <label>New Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
            />
          </div>

          {/* SAVE BUTTON */}
          <button className="save-btn" onClick={handleSave}>
            Save Changes
          </button>
        </div>
      </div>
    </>
  );
};

export default AccountSettings;