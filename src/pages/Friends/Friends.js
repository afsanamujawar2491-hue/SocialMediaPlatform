import React from "react";
import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import "./Friends.css";

const Friends = () => {
  const users = [
    { id: 1, name: "Alice", img: "https://i.pravatar.cc/150?img=1" },
    { id: 2, name: "Bob", img: "https://i.pravatar.cc/150?img=2" },
    { id: 3, name: "Charlie", img: "https://i.pravatar.cc/150?img=3" },
    { id: 4, name: "David", img: "https://i.pravatar.cc/150?img=4" },
  ];

  return (
    <>
      <Navbar />

      <div className="friends-layout">
        <Sidebar />

        <div className="friends-page">
          <h2>Friends</h2>

          <div className="friends-grid">
            {users.map((user) => (
              <div className="friend-card" key={user.id}>
                <img src={user.img} alt="" />

                <h4>{user.name}</h4>

                <div className="friend-actions">
                  <button className="add">Add Friend</button>
                  <button className="remove">Remove</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Friends;