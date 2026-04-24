import React from "react";
import Stories from "../Stories/Stories";
import CreatePost from "../CreatePost/CreatePost";
import Post from "../Post/Post";
import "./Feed.css";

const Feed = () => {
  
  return (
    <div className="feed">
      <Stories />
      <CreatePost />

      <Post />
      <Post />
      <Post />
    </div>
  );
};

export default Feed;