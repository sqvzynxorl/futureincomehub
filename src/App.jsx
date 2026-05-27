import React, { useState } from "react";

export default function App() {
  const [email, setEmail] = useState("");

  const articles = [
    {
      title: "10 AI Tools That Could Explode in 2026",
      category: "AI",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Best Passive Income Businesses To Start",
      category: "Passive Income",
      image:
        "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "How To Make Money With AI Content",
      category: "Business",
      image:
        "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  const affiliateTools = [
    {
      name: "Shopify",
      description: "Start an ecommerce business online.",
    },
    {
      name: "Canva",
      description: "Create graphics and social media content.",
    },
    {
      name: "Hostinger",
      description: "Affordable hosting for websites and blogs.",
    },
  ];

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        background: "#f5f5f5",
        color: "#111",
        minHeight: "100vh",
      }}
    >
      <header
        style={{
          background: "white",
          padding: "20px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid #ddd",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        <h1 style={{ margin: 0 }}>FutureIncome</h1>

        <nav style={{ display: "flex", gap: "20px" }}>
          <a href="#" style={{ textDecoration: "none", color: "black" }}>
            AI
          </a>
          <a href="#" style={{ textDecoration: "none", color: "black" }}>
            Business
          </a>
          <a href="#" style={{ textDecoration: "none", color: "black" }}>
            Passive Income
          </a>
          <a href="#" style={{ textDecoration: "none", color: "black" }}>
            SEO
          </a>
        </nav>
      </header>

      <section
        style={{
          background: "linear-gradient(135deg,#111,#333)",
          color: "white",
          textAlign: "center",
          padding: "120px 40px",
        }}
      >
        <div
          style={{
            display: "inline-block",
            background: "rgba(255,255,255,0.1)",
            padding: "8px 16px",
            borderRadius: "999px",
            marginBottom: "20px",
          }}
        >
          AI + SEO + Affiliate Marketing
        </div>

        <h2
          style={{
            fontSize: "64px",
            maxWidth: "950px",
            margin: "0 auto",
            lineHeight: 1.1,
          }}
        >
          Build Online Income With AI, Business & Passive Income Content
        </h2>

        <p
          style={{
            maxWidth: "760px",
            margin: "30px auto",
            color: "#ccc",
            fontSize: "20px",
            lineHeight: 1.7,
          }}
        >
          A modern content website monetized with Google AdSense, affiliate marketing, SEO traffic, and TikTok growth.
        </p>

        <div style={{ display: "flex", justifyContent: "center", gap: "16px", flexWrap: "wrap" }}>
          <button
            style={{
              background: "white",
              color: "black",
              border: "none",
              padding: "16px 32px",
              borderRadius: "12px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Explore Articles
          </button>

          <button
            style={{
              background: "transparent",
              color: "white",
              border: "1px solid rgba(255,255,255,0.3)",
              padding: "16px 32px",
              borderRadius: "12px",
              cursor: "pointer",
            }}
          >
            Learn SEO
          </button>
        </div>
      </section>

      <section style={{ padding: "70px 40px" }}>
        <h2 style={{ textAlign: "center", fontSize: "48px" }}>
          Trending Articles
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "30px",
            marginTop: "50px",
          }}
        >
          {articles.map((article) => (
            <div
              key={article.title}
              style={{
                background: "white",
                borderRadius: "20px",
                overflow: "hidden",
                boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
              }}
            >
              <img
                src={article.image}
                alt={article.title}
                style={{
                  width: "100%",
                  height: "220px",
                  objectFit: "cover",
                }}
              />

              <div style={{ padding: "24px" }}>
                <span
                  style={{
                    background: "#eee",
                    padding: "6px 12px",
                    borderRadius: "999px",
                    fontSize: "13px",
                  }}
                >
                  {article.category}
                </span>

                <h3 style={{ marginTop: "18px", lineHeight: 1.4 }}>
                  {article.title}
                </h3>

                <p style={{ color: "#666", lineHeight: 1.7 }}>
                  Learn strategies for AI tools, online business, traffic growth, affiliate marketing, and passive income.
                </p>

                <button
                  style={{
                    marginTop: "18px",
                    background: "black",
                    color: "white",
                    border: "none",
                    padding: "12px 22px",
                    borderRadius: "10px",
                    cursor: "pointer",
                  }}
                >
                  Read Article
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        style={{
          margin: "0 40px 60px",
          background: "white",
          borderRadius: "20px",
          padding: "50px",
        }}
      >
        <h2 style={{ fontSize: "42px", textAlign: "center" }}>
          Google AdSense Revenue Section
        </h2>

        <p
          style={{
            textAlign: "center",
            color: "#666",
            maxWidth: "700px",
            margin: "20px auto",
            lineHeight: 1.7,
          }}
        >
          Monetize your traffic using responsive ad placements between articles and content sections.
        </p>

        <div
          style={{
            marginTop: "30px",
            background: "#efefef",
            height: "140px",
            borderRadius: "14px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#777",
            fontSize: "20px",
          }}
        >
          Google AdSense Banner Area
        </div>
      </section>

      <section style={{ padding: "0 40px 70px" }}>
        <h2 style={{ textAlign: "center", fontSize: "46px" }}>
          Recommended Affiliate Tools
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
            marginTop: "40px",
          }}
        >
          {affiliateTools.map((tool) => (
            <div
              key={tool.name}
              style={{
                background: "white",
                borderRadius: "18px",
                padding: "28px",
                boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
              }}
            >
              <h3>{tool.name}</h3>

              <p style={{ color: "#666", lineHeight: 1.7 }}>
                {tool.description}
              </p>

              <button
                style={{
                  marginTop: "16px",
                  background: "black",
                  color: "white",
                  border: "none",
                  padding: "12px 20px",
                  borderRadius: "10px",
                  cursor: "pointer",
                }}
              >
                Affiliate Link
              </button>
            </div>
          ))}
        </div>
      </section>

      <section
        style={{
          background: "#111",
          color: "white",
          textAlign: "center",
          padding: "90px 40px",
        }}
      >
        <h2 style={{ fontSize: "52px" }}>
          Grow SEO Traffic & Build Online Revenue
        </h2>

        <p
          style={{
            maxWidth: "760px",
            margin: "24px auto",
            color: "#bbb",
            lineHeight: 1.8,
            fontSize: "19px",
          }}
        >
          Publish high-value AI and business content, rank on Google, attract social traffic, and monetize with ads and affiliate partnerships.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "12px",
            marginTop: "30px",
            flexWrap: "wrap",
          }}
        >
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              padding: "16px",
              borderRadius: "12px",
              border: "none",
              minWidth: "280px",
            }}
          />

          <button
            style={{
              background: "white",
              color: "black",
              border: "none",
              padding: "16px 28px",
              borderRadius: "12px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Join Newsletter
          </button>
        </div>
      </section>

      <footer
        style={{
          background: "white",
          padding: "30px",
          textAlign: "center",
          borderTop: "1px solid #ddd",
          color: "#666",
        }}
      >
        © 2026 FutureIncome — AI, Business & Passive Income Media Brand
      </footer>
    </div>
  );
}

