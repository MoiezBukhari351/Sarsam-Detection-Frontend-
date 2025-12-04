import React, { useState, useEffect } from "react";

function CommentBox({ value, onCommentChange }) {
  return (
    <div className="mb-3">
      <label className="form-label fw-bold">Additional Comments (Optional):</label>
      <textarea
        value={value}
        onChange={(e) => onCommentChange(e.target.value)}
        placeholder="Write your comment here..."
        rows="4"
        cols="50"
        className="form-control"
        style={{ padding: '10px', fontSize: '16px' }}
      />
    </div>
  );
}

export default CommentBox;
