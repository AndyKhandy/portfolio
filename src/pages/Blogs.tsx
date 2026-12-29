import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { blogPosts } from "../data/blogs";

export function Blogs() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="personal-page">
      <header className="personal-header">
        <p className="personal-kicker">A place to write</p>
        <h1>Things on my mind.</h1>
        <p>Notes on what I’m building, learning, and finding along the way.</p>
      </header>
      {blogPosts.length ? (
        <div className="blog-list">
          {blogPosts.map((post) => (
            <article key={post.slug}>
              <p className="blog-date">{post.date}</p>
              <div>
                <h2>
                  <Link to={`/blogs/${post.slug}`}>{post.title}</Link>
                </h2>
                <p>{post.summary}</p>
                <Link className="editorial-link" to={`/blogs/${post.slug}`}>
                  Read the post ↗
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="personal-empty">
          <span aria-hidden="true">✧</span>
          <p>Posts coming soon.</p>
        </div>
      )}
    </div>
  );
}

export function BlogDetail() {
  const { slug } = useParams();
  const post = blogPosts.find((item) => item.slug === slug);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);
  return (
    <article className="personal-page blog-detail">
      <Link className="personal-back" to="/blogs">
        ← All posts
      </Link>
      {post ? (
        <>
          <header className="personal-header">
            <p className="personal-kicker">{post.date}</p>
            <h1>{post.title}</h1>
            <p>{post.summary}</p>
          </header>
          <div className="blog-body">
            {post.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </>
      ) : (
        <header className="personal-header">
          <h1>Post not found.</h1>
          <p>This post isn’t available.</p>
        </header>
      )}
    </article>
  );
}
