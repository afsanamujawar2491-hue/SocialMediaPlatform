import React from "react";
import "./Post.css";

const Post = () => {
  return (
    <div className="post">
      <div className="post-header">
        <img src="https://i.pravatar.cc/40" alt="" />
        <div>
          <h4>User Name</h4>
          <span>2 hrs ago</span>
        </div>
      </div>

      <p>This is a Facebook-like post UI 🔥</p>

      <img
        src="https://picsum.photos/500/300"
        alt=""
        className="post-img"
      />

      <div className="post-actions">
        <button>👍 Like</button>
        <button>💬 Comment</button>
        <button>↗️ Share</button>
      </div>
    </div>
  );
};

export default Post;