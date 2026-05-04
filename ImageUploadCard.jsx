import React, { useRef, useState } from "react";
import "./App.css";

export default function ImageUploadCard() {
    const fileInputRef = useRef(null);

    const [image, setImage] = useState(null);
    const [likeCount, setLikeCount] = useState(0);
    const [liked, setLiked] = useState(false);
    const [comment, setComment] = useState("");
    const [commentsList, setCommentsList] = useState([]);

    const handleUploadClick = () => {
    fileInputRef.current.click();
    };

    const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
        setImage(URL.createObjectURL(file));
    }
    };

    const handleLike = () => {
    if (!liked) {
        setLikeCount(likeCount + 1);
        setLiked(true);
    } else {
        setLikeCount(likeCount - 1);
        setLiked(false);
    }
    };

    const handleAddComment = () => {
    if (comment.trim() !== "") {
        setCommentsList([...commentsList, comment]);
        setComment("");
    }
    };

    return (
    <div className="page">
        <div className="card">
        <h2>Image Upload with Like & Comments</h2>

        <button className="upload-btn" onClick={handleUploadClick}>
            Upload Image
        </button>

        <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            className="file-input"
            onChange={handleImageChange}
        />

        {image && <img src={image} alt="Preview" className="preview-image" />}

        <div className="like-section">
            <button
            className={`like-btn ${liked ? "liked" : ""}`}
            onClick={handleLike}
            >
            ❤️
            </button>
            <span>{likeCount} Likes</span>
        </div>

        <div className="comment-section">
            <input
            type="text"
            placeholder="Write a comment..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="comment-input"
            />
            <button className="comment-btn" onClick={handleAddComment}>
            Add Comment
            </button>
        </div>

        <div className="comments-box">
            <h3>Comments</h3>
            {commentsList.length === 0 ? (
            <p>No comments yet</p>
            ) : (
            <ul>
                {commentsList.map((item, index) => (
                <li key={index}>{item}</li>
                ))}
            </ul>
            )}
        </div>
        </div>
    </div>
    );
}