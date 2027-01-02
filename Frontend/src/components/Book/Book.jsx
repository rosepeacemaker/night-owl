
import React from "react";
import HTMLFlipBook from "react-pageflip";
import blogData from "../../data/BlogData";
import "./Book.css";

const Book = () => {
  return (
    <div className="book-container">

      <HTMLFlipBook
        width={230}
        height={340}
        size="stretch"
        minWidth={280}
        maxWidth={460}
        minHeight={300}
        maxHeight={680}
        maxShadowOpacity={0.5}
        showCover={true}
        mobileScrollSupport={true}
        usePortrait={true}
        className="night-owl-book"
      >

        {/* Front Cover */}
        <div className="book-page book-cover-page">
          <span className="book-decoration">✦</span>
          <p className="book-small-title">THE WORLD OF</p>
          <h1>NIGHT<br />OWL</h1>
          <div className="book-divider" />
          <p className="book-tagline">
            Stories Beyond Imagination
          </p>
          <span className="book-decoration">✧</span>
        </div>

        {/* Welcome */}
        <div className="book-page">
          <div className="page-content">
            <span className="page-number">01</span>
            <p className="page-category">WELCOME</p>
            <h2>Welcome to Night Owl</h2>
            <p>
              A little corner for curious minds, creative souls
              and people who believe every story has something
              beautiful to tell.
            </p>
            <p className="page-ornament">❧</p>
          </div>
        </div>

        {/* About */}
        <div className="book-page">
          <div className="page-content">
            <span className="page-number">02</span>
            <p className="page-category">OUR STORY</p>
            <h2>About Us</h2>
            <p>
              Night Owl is a place where technology,
              creativity and storytelling come together.
              Explore ideas, discover inspiration and
              enjoy the journey.
            </p>
            <p className="page-ornament">✦</p>
          </div>
        </div>

       
{/* Blog Pages */}
{blogData.map((blog, index) => (
  <div className="book-page blog-page" key={blog.id}>
    <div className="page-content blog-content">

      <div className="blog-topline">
        <span>NIGHT OWL JOURNAL</span>
        <span>{String(index + 3).padStart(2, "0")}</span>
      </div>

      <div className="blog-category">
        {blog.category}
      </div>

      <div className="blog-artwork">
        <span>{blog.image}</span>
        <div className="artwork-caption">
          A STORY WORTH READING
        </div>
      </div>

      <h2 className="blog-title">
        {blog.title}
      </h2>

      <div className="blog-meta">
        <span>{blog.date}</span>
        <span>·</span>
        <span>{blog.readTime}</span>
      </div>

      <div className="blog-separator">✦</div>

      <p className="blog-description">
        {blog.description}
      </p>

      <div className="blog-bottom">
        <span>THE NIGHT OWL COLLECTION</span>
        <span>❧</span>
      </div>

    </div>
  </div>
))}


        {/* Back Cover */}
        <div className="book-page book-cover-page">
          <span className="book-decoration">✦</span>
          <h2>THE END?</h2>
          <p className="book-tagline">
            Every ending is a new beginning.
          </p>
          <span className="book-decoration">✧</span>
        </div>

      </HTMLFlipBook>

      <p className="book-instruction">
        ← TURN THE PAGES →
      </p>

    </div>
  );
};

export default Book;
