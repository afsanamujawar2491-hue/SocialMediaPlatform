import React, { useState, useEffect, useRef } from "react";
import "./CreatePost.css";
import EmojiPicker from "emoji-picker-react";

const CreatePost = ({ onClose, addPost }) => {
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);
  const [showEmoji, setShowEmoji] = useState(false);
  const [location, setLocation] = useState(null);

  const pickerRef = useRef();

  /* 🔥 CREATE POST */
  const handlePost = () => {
    if (!text && !image) return;

   const newPost = {
  text,
  image: image ? URL.createObjectURL(image) : null,
  location,
  time: new Date(),
  user: "Afsana",
  avatar: "https://i.pravatar.cc/150?img=5",
};
    if (addPost) addPost(newPost);
    handleClose();
  };

  /* 🔥 CLOSE MODAL */
  const handleClose = () => {
    if (typeof onClose === "function") {
      onClose();
    }
  };

  /* 🔥 EMOJI SELECT */
const handleEmoji = (emojiData) => {
  setText((prev) => prev + emojiData.emoji);
  //setShowEmoji(false); // 🔥 closes after selection (like Facebook)
};

  /* 🔥 CLOSE ON OUTSIDE CLICK */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target)) {
        setShowEmoji(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () =>
      document.removeEventListener("click", handleClickOutside);
  }, []);


  /*For adding location */
const handleLocation = () => {
  if (!navigator.geolocation) {
    alert("Geolocation not supported");
    return;
  }

  navigator.geolocation.getCurrentPosition(async (position) => {
    const { latitude, longitude } = position.coords;

    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
      );

      const data = await res.json();

      const city =
        data.address.city ||
        data.address.town ||
        data.address.village ||
        data.address.state;

      setLocation(city);
    } catch (error) {
      console.error("Location fetch error:", error);
      setLocation("Unknown location");
    }
  });
};

  /* 🔥 CLOSE ON ESC */
  // useEffect(() => {
  //   const handleEsc = (e) => {
  //     if (e.key === "Escape") handleClose();
  //   };

  //   window.addEventListener("click", handleEsc);
  //   return () => window.removeEventListener("click", handleEsc);
  // }, []);

  return (
    <div className="fb-modal" onClick={handleClose}>
      <div
        className="fb-post-box"
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="fb-header">
          <h3>Create Post</h3>
          <span className="close-btn" onClick={handleClose}>
            ✖
          </span>
        </div>

        <hr />

        {/* USER */}
        <div className="fb-user">
          <img src="https://i.pravatar.cc/150?img=5" alt="" />
          <div>
            <h4>Afsana</h4>
            <span className="privacy">🌍 Public</span>
          </div>
        </div>

        {/* TEXT */}
        <textarea
          placeholder="What's on your mind, Afsana?"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        {/* IMAGE PREVIEW */}
        {image && (
          <img
            src={URL.createObjectURL(image)}
            alt=""
            className="fb-preview"
          />
        )}

        {/* OPTIONS */}
        <div className="fb-options">
          <span>Add to your post</span>

          {/* IMAGE */}
          <label>
            📷
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => setImage(e.target.files[0])}
            />
          </label>

          {/* EMOJI */}
          <div className="emoji-wrapper">
            <span
              onClick={(e) => {
                e.stopPropagation();
                setShowEmoji((prev) => !prev);
              }}
            >
              😊
            </span>

          {showEmoji && (
             <div className="emoji-picker" ref={pickerRef}>
            <EmojiPicker onEmojiClick={handleEmoji} />
            </div>
              )}
          </div>

         <span onClick={handleLocation}>📍</span>
        {location && (
  <p className="location-text">📍 {location}</p>
)}
        </div>

        {/* POST BUTTON */}
        <button
          className={`fb-post-btn ${
            !text && !image ? "disabled" : ""
          }`}
          onClick={handlePost}
        >
          Post
        </button>
      </div>
    </div>
  );
};

export default CreatePost;