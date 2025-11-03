import React, { useEffect, useState } from "react";
import "./App.css";

const RedditPosts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRedditData = async () => {
      try {
        const response = await fetch("http://localhost:5001/reddit");
        if (!response.ok) throw new Error("Failed to fetch Reddit data");
        const json = await response.json();
        const children = json?.data?.children || [];
        const formattedPosts = children.map((child) => child.data);
        setPosts(formattedPosts);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchRedditData();
  }, []);

  if (loading) return <p className="loading">Loading...</p>;
  if (error) return <p className="error">Error: {error}</p>;

  return (
    <div className="container">
      <h1 className="title">Reactjs Posts</h1>
      <div className="grid">
        {posts.map((post) => (
          <div key={post.id} className="card">
            <h2 className="post-title">{post.title}</h2>
            {post.selftext_html ? (
              <div
                className="post-text"
                dangerouslySetInnerHTML={{ __html: post.selftext_html }}
              />
            ) : (
              <p className="post-placeholder">(No description provided)</p>
            )}
            <a
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="post-link"
            >
              {post.url}
            </a>
            <p className="post-score">Score: {post.score}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RedditPosts;
