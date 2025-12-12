import React from "react";

export default function BookThumbnail({ book }) {
  const title = book?.title ?? "Untitled";
  const author = book?.authors?.[0]?.name ?? "Unknown";
  const thumb = book?.formats?.["image/jpeg"] ?? book?.formats?.["image/png"];

  return (
    <div className="book-thumb" role="article" aria-label={title}>
      {thumb ? (
        <img className="book-cover" src={thumb} alt={title} />
      ) : (
        <div className="book-cover">
          <span style={{ fontSize: 11, color: "#94a3b8" }}>No image</span>
        </div>
      )}
      <div className="book-title" title={title}>
        {title.toUpperCase()}
      </div>
      <div className="book-author" title={author}>
        {author}
      </div>
    </div>
  );
}
