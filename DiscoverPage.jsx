import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom"; // ⭐ Added for routing
import "./DiscoverPage.css";

const SAMPLE_PROJECTS = [
  {
    id: "p1",
    title: "Aurora UI Kit",
    desc: "A modern design system for dashboards and admin panels.",
    tags: ["design", "ui", "react"],
    stars: 324,
    date: "2025-06-02",
    image:
      "https://images.unsplash.com/photo-1526378723361-6f4b2e4b2f1d?auto=format&fit=crop&w=800&q=60",
  },
  {
    id: "p2",
    title: "Clean Water for Rural Village",
    desc: "Lightweight weather widget with animated icons.",
    tags: ["widget", "api", "javascript"],
    stars: 210,
    date: "2025-09-12",
    image:
      "https://www.bing.com/th/id/OIP.glqUHXis-_hpuU9PaBg9MQHaFc?w=270&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.5&pid=3.1&rm=2",
  },
  {
    id: "p3",
    title: "TinyML Birdsong",
    desc: "Edge ML model that recognizes birdsongs for conservationists.",
    tags: ["ml", "edge", "python"],
    stars: 480,
    date: "2024-11-01",
    image:
      "https://images.unsplash.com/photo-1504198458649-3128b932f49b?auto=format&fit=crop&w=800&q=60",
  },
  {
    id: "p4",
    title: "BudgetBuddy",
    desc: "Simple personal finance tracker with smart insights.",
    tags: ["finance", "productivity", "react"],
    stars: 145,
    date: "2025-01-20",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=60",
  },
  {
    id: "p5",
    title: "GreenRoute",
    desc: "Route planner that prioritizes low-emission paths.",
    tags: ["maps", "sustainability", "api"],
    stars: 399,
    date: "2025-07-18",
    image:
      "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?auto=format&fit=crop&w=800&q=60",
  },
  {
    id: "p6",
    title: "SketchNotes",
    desc: "Collaborative whiteboard for quick visual notes.",
    tags: ["collaboration", "canvas", "websockets"],
    stars: 88,
    date: "2024-06-10",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=60",
  },
  {
    id: "p7",
    title: "Nebula Charts",
    desc: "Interactive data visualization components for dashboards.",
    tags: ["charts", "visualization", "react"],
    stars: 522,
    date: "2025-03-11",
    image:
      "https://images.unsplash.com/photo-1556155092-8707de31f9c4?auto=format&fit=crop&w=800&q=60",
  },
  {
    id: "p8",
    title: "MotionFrame",
    desc: "A mini animation engine for creating smooth UI transitions.",
    tags: ["animation", "frontend", "javascript"],
    stars: 278,
    date: "2025-02-22",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=60",
  },
];

export default function DiscoverPage() {
  const [query, setQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("");
  const [sort, setSort] = useState("newest");
  const [favorites, setFavorites] = useState(new Set());

  const navigate = useNavigate(); // ⭐ Hook for navigation

  const allTags = useMemo(() => {
    const s = new Set();
    SAMPLE_PROJECTS.forEach((p) => p.tags.forEach((t) => s.add(t)));
    return Array.from(s).sort();
  }, []);

  const filtered = useMemo(() => {
    let items = SAMPLE_PROJECTS.filter((p) => {
      const text = (p.title + " " + p.desc + " " + p.tags.join(" ")).toLowerCase();
      const matchesQuery = text.includes(query.toLowerCase());
      const matchesTag = selectedTag ? p.tags.includes(selectedTag) : true;
      return matchesQuery && matchesTag;
    });

    if (sort === "newest") {
      items.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sort === "popular") {
      items.sort((a, b) => b.stars - a.stars);
    }
    return items;
  }, [query, selectedTag, sort]);

  function toggleFavorite(id) {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="discover-root">
      <div className="container">
        <header>
          <div className="title">
            <h1>Discover Projects</h1>
            <p>Explore open-source and community-made projects.</p>
          </div>

          <div className="controls">
            <div className="searchWrap">
              <input
                type="search"
                placeholder="Search projects, tags or descriptions"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <select
              className="select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="newest">Newest</option>
              <option value="popular">Most Popular</option>
            </select>
          </div>
        </header>

        <div className="tags">
          <button
            className={`tagBtn ${selectedTag === "" ? "active" : ""}`}
            onClick={() => setSelectedTag("")}
          >
            All
          </button>

          {allTags.slice(0, 4).map((t) => (
            <button
              key={t}
              className={`tagBtn ${selectedTag === t ? "active" : ""}`}
              onClick={() => setSelectedTag((prev) => (prev === t ? "" : t))}
            >
              {t}
            </button>
          ))}
        </div>

        <main>
          {filtered.length === 0 ? (
            <div className="empty">
              <h2>No projects found</h2>
              <p>Try a different search or remove tag filters.</p>
            </div>
          ) : (
            <section className="grid">
              {filtered.map((p) => (
                <article
                  key={p.id}
                  className="card"
                  aria-labelledby={`title-${p.id}`}
                  onClick={() => navigate(`/donate/${p.id}`)} // ⭐ Click→Donation Page
                  style={{ cursor: "pointer" }}
                >
                  <div className="cover">
                    <img src={p.image} alt={p.title} />
                  </div>

                  <div className="cardContent">
                    <h3 id={`title-${p.id}`}>{p.title}</h3>
                    <p>{p.desc}</p>

                    <div className="meta">
                      <div className="tagsRow">
                        {p.tags.slice(0, 3).map((t) => (
                          <span key={t} className="chip">
                            {t}
                          </span>
                        ))}
                      </div>

                      <div aria-hidden>⭐ {p.stars}</div>
                    </div>

                    <div className="cardFooter">
                      <time dateTime={p.date}>{new Date(p.date).toLocaleDateString()}</time>
                      <span className="viewLink">View</span>
                    </div>
                  </div>
                </article>
              ))}
            </section>
          )}
        </main>

        <footer>Showing {filtered.length} projects</footer>
      </div>
    </div>
  );
}

