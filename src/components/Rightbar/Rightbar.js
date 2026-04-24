import React, { useState } from "react";
import "./Rightbar.css";

const Rightbar = () => {
  const [open, setOpen] = useState(true);

  return (
    <>
      {/* COLLAPSED BUTTON */}
      {!open && (
        <div className="chat-toggle" onClick={() => setOpen(true)}>
          💬 Chats
        </div>
      )}

      {/* RIGHT SIDEBAR */}
      <div className={`rightbar ${open ? "open" : "closed"}`}>
        <div className="rightbar-header">
          <h4>Contacts</h4>
          <span onClick={() => setOpen(false)}>—</span>
        </div>

        <div className="friend">
          <span className="online"></span> User 1
        </div>

        <div className="friend">
          <span className="online"></span> User 2
        </div>

        <div className="friend">
          <span className="online"></span> User 3
        </div>
      </div>
    </>
  );
};

export default Rightbar;