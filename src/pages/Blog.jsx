import React from 'react';

const Blog = () => {
  const blogs = [
    { title: "The Art of Long Cold Fermentation", date: "June 10, 2026", excerpt: "Discover how slowing down your dough process unlocks incredible gut health parameters and structural crust complexity.", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=80" },
    { title: "Perfect Hydration Formulas Explained", date: "May 24, 2026", excerpt: "Struggling with sticky low yield profiles? Let's fix your water baker calculations for flawless shaping results.", img: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=500&q=80" }
  ];

  return (
    <div className="blog-page-layout">
      <h1 data-aos="fade-down">Flour Power Chronicles</h1>
      <div className="blog-posts-feed">
        {blogs.map((post, i) => (
          <article className="blog-post-card" key={i} data-aos="fade-right" data-aos-delay={i * 150}>
            <div className="blog-thumbnail-wrapper">
              <img src={post.img} alt={post.title} />
            </div>
            <div className="blog-post-text">
              <span className="blog-date">{post.date}</span>
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
              <button className="blog-read-more-link">Read Full Post →</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Blog;