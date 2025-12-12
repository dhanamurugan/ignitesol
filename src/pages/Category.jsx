import React, { useEffect, useState, useRef, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import BookThumbnail from "../components/BookThumbnail";
import { useI18n } from "../contexts/I18nContext";

import BackIcon from "../assets/Back.svg";
import SearchIcon from "../assets/Search.svg";
import CancelIcon from "../assets/Cancel.svg";

const API_BASE = "https://gutendex.com/books";

export default function Category() {
  const { name } = useParams();
  const navigate = useNavigate();
  const { loca } = useI18n();

  const [books, setBooks] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [query, setQuery] = useState("");

  const observerRef = useRef(null);
  const categoryTitle = decodeURIComponent(name);

  const fetchBooks = useCallback(
    async (p, q, append = false) => {
      setLoading(true);

      try {
        const url = new URL(API_BASE);
        url.searchParams.set("page", p);
        if (q) url.searchParams.set("search", q);

        const res = await fetch(url);
        const json = await res.json();

        const filtered = json.results.filter((book) => {
          const subjects = book.subjects?.map((s) => s.toLowerCase()) || [];
          return subjects.some((s) => s.includes(categoryTitle.toLowerCase()));
        });

        setBooks((prev) => (append ? [...prev, ...filtered] : filtered));
        setHasMore(Boolean(json.next));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    },
    [categoryTitle]
  );

  const handleBack = () => {
    if (window.history.state && window.history.length > 2) {
      navigate(-1);
    } else {
      navigate("/", { replace: true });
    }
  };
  useEffect(() => {
    setPage(1);
    fetchBooks(1, query, false);
  }, [name, query, fetchBooks]);

  useEffect(() => {
    if (!observerRef.current) {
      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          setPage((prev) => prev + 1);
        }
      });
    }

    const sentinel = document.getElementById("scroll-sentinel");
    if (sentinel) observerRef.current.observe(sentinel);

    return () => {
      if (sentinel) observerRef.current.unobserve(sentinel);
    };
  }, [hasMore, loading]);

  useEffect(() => {
    if (page === 1) return;
    fetchBooks(page, query, true);
  }, [page, query, fetchBooks]);

  return (
    <div className="page category-page">
      <div className="cat-header">
        <div className="cat-left">
          <button className="back-btn" onClick={handleBack}>
            <img src={BackIcon} alt="back" />
          </button>

          <h2 className="cat-title">{categoryTitle}</h2>
        </div>
        <div className="search-wrapper">
          <img src={SearchIcon} className="search-icon" alt="search" />

          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder={loca.searchPlaceholder}
            className="search-input"
          />

          {query.length > 0 && (
            <img
              src={CancelIcon}
              className="cancel-icon"
              alt="clear"
              onClick={() => setQuery("")}
            />
          )}
        </div>
      </div>

      <div className="book-grid">
        {books.map((b) => (
          <BookThumbnail key={b.id} book={b} />
        ))}
      </div>

      <div id="scroll-sentinel" style={{ height: 20 }}></div>

      {loading && <div style={{ padding: 16 }}>Loading...</div>}

      {!loading && books.length === 0 && (
        <div style={{ padding: 16 }}>No books found for "{categoryTitle}"</div>
      )}
    </div>
  );
}
