import React from "react";
import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import "./Help.css";

const Help = () => {
  return (
    <>
      <Navbar />

      <div className="help-layout">
        <Sidebar />

        <div className="help-page">
          <h2>Help & Support</h2>

          <div className="help-item">
            <h4>Report a Problem</h4>
            <p>Let us know if something isn't working.</p>
          </div>

          <div className="help-item">
            <h4>Help Center</h4>
            <p>Find answers to common questions.</p>
          </div>

          <div className="help-item">
            <h4>Contact Support</h4>
            <p>Reach out to our support team.</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Help;