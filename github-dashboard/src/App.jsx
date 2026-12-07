import { useEffect, useState } from "react";
import "./styles.css";

const USER = "Chirag-2007";

function Icon({ children, size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={children} />
    </svg>
  );
}

function GitHubLogo() {
  return (
    <svg width="32" height="32" viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

function Navbar({ avatar }) {
  return (
    <header className="navbar">
      <div className="nav-left">
        <button className="icon-btn">
          <Icon>M3 6h18 M3 12h18 M3 18h18</Icon>
        </button>

        <GitHubLogo />

        <h3>Dashboard</h3>
      </div>

      <div className="nav-right">
        <div className="search-box">
          <Icon>M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16 M21 21l-4.3-4.3</Icon>

          <input type="text" placeholder="Type / to search" />

          <span>/</span>
        </div>

        <button className="icon-btn">
          <Icon>M12 3v18 M3 12h18</Icon>
        </button>

        <button className="icon-btn">
          <Icon>M4 5h16v14H4z M8 9h8 M8 13h5</Icon>
        </button>

        <button className="icon-btn">
          <Icon>M4 4h16v16H4z M8 8h8 M8 12h8</Icon>
        </button>

        <button className="icon-btn">
          <Icon>M5 3h14v18H5z M8 7h8 M8 11h8</Icon>
        </button>

        <img
          className="profile-img"
          src={avatar || `https://github.com/${USER}.png`}
          alt="Profile"
        />
      </div>
    </header>
  );
}

function Sidebar({ repositories, status }) {
  const [search, setSearch] = useState("");
  const [pinned, setPinned] = useState("Home");

  const filteredRepos = repositories.filter((repo) =>
    repo.full_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <aside className="sidebar">
      <div className="sidebar-nav">
        <div className="sidebar-item active">
          <span>⌂</span>
          <b>Home</b>

          <button
            className="pin-btn"
            onClick={() => setPinned("Home")}
            title="Pin Home"
          >
            {pinned === "Home" ? "📌" : "○"}
          </button>
        </div>

        <div className="sidebar-item">
          <span>◎</span>
          <span>Feed</span>

          <button
            className="pin-btn"
            onClick={() => setPinned("Feed")}
            title="Pin Feed"
          >
            {pinned === "Feed" ? "📌" : "○"}
          </button>
        </div>
      </div>

      <hr />

      <div className="repo-heading">
        <h4>Top repositories</h4>
      </div>

      <input
        className="repo-search"
        type="text"
        placeholder="Find a repository..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="repo-list">
        {status === "loading" && (
          <p className="muted">Loading repositories...</p>
        )}

        {status === "error" && (
          <p className="muted">Unable to load repositories.</p>
        )}

        {status === "ready" && filteredRepos.length === 0 && (
          <p className="muted">No repositories found.</p>
        )}

        {filteredRepos.map((repo) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            className="repo-item"
          >
            <img src={repo.owner.avatar_url} alt="" />
            <span>{repo.full_name}</span>
          </a>
        ))}
      </div>
    </aside>
  );
}

function Greeting() {
  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? "Good morning"
      : hour < 17
      ? "Good afternoon"
      : "Good evening";

  return (
    <div className="greeting">
      <div className="greeting-left">
        <span className="copilot-icon">✦</span>

        <h1>
          {greeting}, {USER}!
        </h1>
      </div>

      <div className="greeting-right">
        <span className="preview-badge">Preview</span>
        <span>⌄</span>
      </div>
    </div>
  );
}

function CopilotInput() {
  const [prompt, setPrompt] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!prompt.trim()) return;

    console.log("User prompt:", prompt);
    setPrompt("");
  };

  return (
    <form className="copilot-input" onSubmit={handleSubmit}>
      <div className="copilot-input-top">

        <textarea
          placeholder="Ask Anything or type @ to add contxt..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          rows={2}
        />
      </div>

      <div className="copilot-input-bottom">
        <div className="input-actions">
          <button type="button" className="input-icon" title="Add attachment">
            +
          </button>
        </div>

        <div className="input-actions">
          <button type="button" className="input-icon" title="Voice input">
            <Icon>M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3 M19 10v1a7 7 0 0 1-14 0v-1 M12 18v4 M8 22h8</Icon>
          </button>

          <button
            type="submit"
            className="send-btn"
            disabled={!prompt.trim()}
            title="Send prompt"
          >
            ↑
          </button>
        </div>
      </div>
    </form>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [repositories, setRepositories] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    async function fetchGitHubData() {
      try {
        const [userResponse, repoResponse] = await Promise.all([
          fetch(`https://api.github.com/users/${USER}`),

          fetch(
            `https://api.github.com/users/${USER}/repos?sort=pushed&per_page=30`
          ),
        ]);

        if (!userResponse.ok || !repoResponse.ok) {
          throw new Error("GitHub API request failed");
        }

        const userData = await userResponse.json();
        const repoData = await repoResponse.json();

        setUser(userData);
        setRepositories(repoData);
        setStatus("ready");
      } catch (error) {
        console.error(error);
        setStatus("error");
      }
    }

    fetchGitHubData();
  }, []);

  return (
    <div className="app">
      <Navbar avatar={user?.avatar_url} />

      <div className="dashboard-layout">
        <Sidebar repositories={repositories} status={status} />

        <main className="main-content">
          <Greeting />

          <div className="copilot-container">
            <CopilotInput />
          </div>
        </main>
      </div>
    </div>
  );
}
