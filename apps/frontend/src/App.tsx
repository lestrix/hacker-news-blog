import React, { useEffect, useState, useRef } from "react";
import { api } from "./api/client";
import type { Post } from "@hackernews/shared";

// Matrix rain effect component
function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const characters = "01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン";
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops: number[] = [];

    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100;
    }

    function draw() {
      if (!ctx || !canvas) return;

      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#00ff00";
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = characters[Math.floor(Math.random() * characters.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }

    const interval = setInterval(draw, 33);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} id="matrix-canvas" />;
}

export default function App() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPost, setNewPost] = useState({
    title: "",
    content: "",
    author: "",
    tags: "",
    published: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [healthStatus, setHealthStatus] = useState<string>("");
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    checkHealth();
    loadPosts();
  }, []);

  const checkHealth = async () => {
    try {
      const health = await api.health();
      setHealthStatus(`[ONLINE] ${new Date(health.timestamp).toLocaleTimeString()}`);
    } catch (err) {
      setHealthStatus("[OFFLINE] CONNECTION FAILED");
    }
  };

  const loadPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getPosts();
      setPosts(data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    } catch (err) {
      setError(err instanceof Error ? err.message : "FAILED TO LOAD POSTS");
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.title.trim() || !newPost.content.trim() || !newPost.author.trim()) {
      setError("TITLE, CONTENT, AND AUTHOR ARE REQUIRED");
      return;
    }

    try {
      const tags = newPost.tags
        .split(",")
        .map((t) => t.trim())
        .filter((t) => t.length > 0);

      const post = await api.createPost({
        title: newPost.title.trim(),
        content: newPost.content.trim(),
        author: newPost.author.trim(),
        tags,
        published: newPost.published,
      });

      setPosts([post, ...posts]);
      setNewPost({ title: "", content: "", author: "", tags: "", published: false });
      setShowForm(false);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "FAILED TO CREATE POST");
    }
  };

  const handleTogglePublished = async (post: Post) => {
    try {
      const updated = await api.updatePost(post.id, { published: !post.published });
      setPosts(posts.map((p) => (p.id === post.id ? updated : p)));
    } catch (err) {
      setError(err instanceof Error ? err.message : "FAILED TO UPDATE POST");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("DELETE THIS POST? THIS ACTION CANNOT BE UNDONE.")) return;

    try {
      await api.deletePost(id);
      setPosts(posts.filter((p) => p.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "FAILED TO DELETE POST");
    }
  };

  return (
    <>
      <MatrixRain />
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "2rem" }}>
        {/* ASCII Art Header */}
        <div style={{ marginBottom: "2rem", textAlign: "center" }}>
          <pre className="glow" style={{ fontSize: "1.5rem", lineHeight: 1.2 }}>
{`
██╗  ██╗██╗  ██╗ ██████╗██╗  ██╗██████╗ ███╗   ██╗██████╗ ██╗    ██╗███████╗
██║  ██║██║  ██║██╔════╝██║ ██╔╝██╔══██╗████╗  ██║██╔══██╗██║    ██║██╔════╝
███████║███████║██║     █████╔╝ ███████║██╔██╗ ██║█████═╝ ██║ █╗ ██║███████╗
██╔══██║╚════██║██║     ██╔═██╗ ██╔══██║██║╚██╗██║██╔══██╗██║███╗██║╚════██║
██║  ██║     ██║╚██████╗██║  ██╗██║  ██║██║ ╚████║██████╔╝╚███╔███╔╝███████║
╚═╝  ╚═╝     ╚═╝ ╚═════╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝╚═════╝  ╚══╝╚══╝ ╚══════╝
`}
          </pre>
          <p style={{ marginTop: "1rem", fontSize: "1.2rem", letterSpacing: "3px" }}>
            {'>'} N3WS FR0M TH3 D1G1T4L UND3RGR0UND {'<'}
          </p>
          <p style={{ fontSize: "0.875rem", marginTop: "0.5rem", color: healthStatus.includes("ONLINE") ? "#00ff00" : "#ff0000" }}>
            SYS STATUS: {healthStatus}
          </p>
        </div>

        {error && (
          <div className="error">
            <strong>[!] ERROR:</strong> {error}
            <button
              onClick={() => setError(null)}
              style={{
                marginLeft: "1rem",
                padding: "0.25rem 0.5rem",
                fontSize: "0.75rem"
              }}
            >
              DISMISS
            </button>
          </div>
        )}

        {/* Create Post Form */}
        <div className="terminal-border" style={{ marginBottom: "2rem" }}>
          <div className="terminal-header">
            <span className="glitch">{'>'} NEW_POST_TERMINAL</span>
            <button
              onClick={() => setShowForm(!showForm)}
              style={{ float: "right", padding: "0.25rem 0.75rem", fontSize: "0.875rem" }}
            >
              {showForm ? "[-] HIDE" : "[+] SHOW"}
            </button>
          </div>

          {showForm && (
            <form onSubmit={handleCreate} style={{ marginTop: "1rem" }}>
              <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", marginBottom: "0.5rem", textTransform: "uppercase", fontSize: "0.875rem" }}>
                  {'>'} TITLE:
                </label>
                <input
                  type="text"
                  value={newPost.title}
                  onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                  placeholder="ENTER POST TITLE..."
                  style={{ width: "100%" }}
                  maxLength={200}
                />
              </div>

              <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", marginBottom: "0.5rem", textTransform: "uppercase", fontSize: "0.875rem" }}>
                  {'>'} AUTHOR:
                </label>
                <input
                  type="text"
                  value={newPost.author}
                  onChange={(e) => setNewPost({ ...newPost, author: e.target.value })}
                  placeholder="ENTER AUTHOR NAME..."
                  style={{ width: "100%" }}
                  maxLength={100}
                />
              </div>

              <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", marginBottom: "0.5rem", textTransform: "uppercase", fontSize: "0.875rem" }}>
                  {'>'} CONTENT:
                </label>
                <textarea
                  value={newPost.content}
                  onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                  placeholder="ENTER POST CONTENT..."
                  style={{ width: "100%", minHeight: "150px" }}
                />
              </div>

              <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", marginBottom: "0.5rem", textTransform: "uppercase", fontSize: "0.875rem" }}>
                  {'>'} TAGS (COMMA SEPARATED):
                </label>
                <input
                  type="text"
                  value={newPost.tags}
                  onChange={(e) => setNewPost({ ...newPost, tags: e.target.value })}
                  placeholder="SECURITY, HACKING, CRYPTO..."
                  style={{ width: "100%" }}
                />
              </div>

              <div style={{ marginBottom: "1rem", display: "flex", alignItems: "center" }}>
                <input
                  type="checkbox"
                  id="published"
                  checked={newPost.published}
                  onChange={(e) => setNewPost({ ...newPost, published: e.target.checked })}
                />
                <label htmlFor="published" style={{ marginLeft: "0.75rem", textTransform: "uppercase", fontSize: "0.875rem", cursor: "pointer" }}>
                  PUBLISH IMMEDIATELY
                </label>
              </div>

              <button type="submit" style={{ marginRight: "1rem" }}>
                [SUBMIT] CREATE POST
              </button>
              <button type="button" onClick={() => {
                setNewPost({ title: "", content: "", author: "", tags: "", published: false });
                setShowForm(false);
              }}>
                [CANCEL]
              </button>
            </form>
          )}
        </div>

        {/* Posts List */}
        <div className="terminal-border">
          <div className="terminal-header">
            <span className="glitch">{'>'} POST_DATABASE [{posts.length}]</span>
            <span className="blink" style={{ float: "right" }}>_</span>
          </div>

          {loading ? (
            <p className="loading" style={{ padding: "2rem", textAlign: "center" }}>
              LOADING POSTS
            </p>
          ) : posts.length === 0 ? (
            <p style={{ padding: "2rem", textAlign: "center", color: "#666" }}>
              NO POSTS FOUND. CREATE YOUR FIRST POST ABOVE.
            </p>
          ) : (
            <div>
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="terminal-border"
                  style={{
                    marginBottom: "1rem",
                    background: post.published ? "rgba(0, 51, 0, 0.2)" : "rgba(51, 51, 51, 0.1)",
                  }}
                >
                  <div style={{ marginBottom: "0.75rem" }}>
                    <h3 className="glitch" style={{ display: "inline-block", fontSize: "1.25rem" }}>
                      {post.title}
                    </h3>
                    <span className={`badge ${post.published ? "published" : "draft"}`}>
                      {post.published ? "[PUBLISHED]" : "[DRAFT]"}
                    </span>
                  </div>

                  <div style={{ marginBottom: "1rem", lineHeight: 1.6 }}>
                    {post.content}
                  </div>

                  {post.tags && post.tags.length > 0 && (
                    <div style={{ marginBottom: "1rem" }}>
                      {post.tags.map((tag, idx) => (
                        <span key={idx} className="tag">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div style={{
                    borderTop: "1px solid #003300",
                    paddingTop: "0.75rem",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontSize: "0.875rem"
                  }}>
                    <div>
                      <div>{'>'} AUTHOR: {post.author}</div>
                      <div style={{ marginTop: "0.25rem" }}>
                        {'>'} CREATED: {new Date(post.createdAt).toLocaleString()}
                      </div>
                      {post.updatedAt && (
                        <div style={{ marginTop: "0.25rem" }}>
                          {'>'} UPDATED: {new Date(post.updatedAt).toLocaleString()}
                        </div>
                      )}
                    </div>

                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <button
                        onClick={() => handleTogglePublished(post)}
                        style={{ padding: "0.5rem 1rem", fontSize: "0.875rem" }}
                      >
                        {post.published ? "[UNPUBLISH]" : "[PUBLISH]"}
                      </button>
                      <button
                        onClick={() => handleDelete(post.id)}
                        style={{
                          padding: "0.5rem 1rem",
                          fontSize: "0.875rem",
                          borderColor: "#ff0000",
                          color: "#ff0000"
                        }}
                      >
                        [DELETE]
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{ marginTop: "2rem", textAlign: "center", fontSize: "0.875rem", opacity: 0.7 }}>
          <p>{'>'} SECURE CONNECTION ESTABLISHED</p>
          <p style={{ marginTop: "0.5rem" }}>{'>'} ALL DATA ENCRYPTED WITH MATRIX PROTOCOL</p>
          <p className="blink" style={{ marginTop: "1rem" }}>_</p>
        </div>
      </div>
    </>
  );
}
