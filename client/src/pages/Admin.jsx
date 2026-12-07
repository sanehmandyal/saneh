import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  LuArrowLeft,
  LuCheck,
  LuLock,
  LuLogOut,
  LuMail,
  LuRefreshCw,
  LuTrash2,
} from "react-icons/lu";
import { API_URL } from "../utils/links";
import portfolioData from "../data/portfolioData";
import Seo from "../components/Seo";

const TOKEN_KEY = "portfolio_admin_token";

function formatDate(iso) {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    });
  } catch {
    return iso;
  }
}

export default function Admin() {
  const { personal } = portfolioData;
  const [token, setToken] = useState(() => sessionStorage.getItem(TOKEN_KEY) || "");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const signOut = useCallback(() => {
    sessionStorage.removeItem(TOKEN_KEY);
    setToken("");
    setMessages([]);
    setFetchError("");
  }, []);

  const loadMessages = useCallback(
    async (pageNum = 1, activeToken = token) => {
      if (!activeToken) return;
      setLoading(true);
      setFetchError("");
      try {
        const res = await fetch(`${API_URL}/api/admin/messages?page=${pageNum}&limit=20`, {
          headers: { Authorization: `Bearer ${activeToken}` },
        });
        const data = await res.json().catch(() => ({}));
        if (res.status === 401) {
          signOut();
          setAuthError("Session expired. Please sign in again.");
          return;
        }
        if (!res.ok) {
          throw new Error(data.message || "Could not load messages.");
        }
        setMessages(data.messages || []);
        setPage(data.page || 1);
        setTotalPages(Math.max(1, data.totalPages || 1));
        setTotal(data.total || 0);
      } catch (err) {
        setFetchError(err.message === "Failed to fetch" ? "Couldn't reach the API server." : err.message);
      } finally {
        setLoading(false);
      }
    },
    [token, signOut]
  );

  useEffect(() => {
    if (token) {
      loadMessages(1, token);
    }
  }, [token, loadMessages]);

  const onLogin = async (e) => {
    e.preventDefault();
    setAuthError("");
    setLoggingIn(true);
    try {
      const res = await fetch(`${API_URL}/api/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.token) {
        throw new Error(data.message || "Sign in failed.");
      }
      sessionStorage.setItem(TOKEN_KEY, data.token);
      setToken(data.token);
      setPassword("");
    } catch (err) {
      setAuthError(err.message === "Failed to fetch" ? "Couldn't reach the API server." : err.message);
    } finally {
      setLoggingIn(false);
    }
  };

  const toggleRead = async (id, currentRead) => {
    try {
      const res = await fetch(`${API_URL}/api/admin/messages/${id}/read`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ read: !currentRead }),
      });
      if (res.status === 401) return signOut();
      if (res.ok) {
        setMessages((prev) =>
          prev.map((m) => (m._id === id ? { ...m, read: !currentRead } : m))
        );
      }
    } catch {
      // ignore transient toggle error
    }
  };

  const deleteMessage = async (id) => {
    if (!window.confirm("Delete this inquiry permanently?")) return;
    try {
      const res = await fetch(`${API_URL}/api/admin/messages/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) return signOut();
      if (res.ok) {
        setMessages((prev) => prev.filter((m) => m._id !== id));
        setTotal((t) => Math.max(0, t - 1));
      }
    } catch {
      setFetchError("Could not delete message.");
    }
  };

  return (
    <main className="min-h-[80vh] pt-24 pb-16 sm:pt-28 sm:pb-20">
      <Seo title={`Admin Inbox - ${personal.name}`} description="Private portfolio inquiry inbox." />
      <div className="container-x max-w-4xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
        >
          <LuArrowLeft aria-hidden="true" className="h-4 w-4" /> Back to Portfolio
        </Link>

        {!token ? (
          <section className="card mx-auto mt-8 max-w-md p-6 sm:p-8">
            <div className="flex items-center gap-2.5 text-accent">
              <LuLock aria-hidden="true" className="h-5 w-5" />
              <p className="eyebrow">Protected Access</p>
            </div>
            <h1 className="mt-2 text-2xl font-bold text-ink">Messages Inbox</h1>
            <p className="mt-1.5 text-sm text-muted">
              Sign in with your admin credentials to view inquiries from any device.
            </p>

            <form onSubmit={onLogin} className="mt-6 space-y-4">
              <div>
                <label htmlFor="adm-user" className="mb-1.5 block text-sm font-medium text-ink">
                  Username
                </label>
                <input
                  id="adm-user"
                  autoComplete="username"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full rounded-md border border-line bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
                />
              </div>

              <div>
                <label htmlFor="adm-pass" className="mb-1.5 block text-sm font-medium text-ink">
                  Password
                </label>
                <input
                  id="adm-pass"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-md border border-line bg-bg px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25"
                />
              </div>

              {authError && (
                <p
                  role="alert"
                  className="rounded-md border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-sm text-red-600 dark:text-red-400"
                >
                  {authError}
                </p>
              )}

              <button type="submit" disabled={loggingIn} className="btn btn-primary w-full">
                {loggingIn ? "Signing in…" : "Sign In"}
              </button>
            </form>
          </section>
        ) : (
          <section className="mt-6">
            <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-2xl font-bold text-ink sm:text-3xl">Inbox</h1>
                <p className="mt-1 text-sm text-muted">
                  {total} {total === 1 ? "message" : "messages"} saved
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => loadMessages(page)}
                  disabled={loading}
                  className="btn btn-outline btn-sm"
                >
                  <LuRefreshCw
                    aria-hidden="true"
                    className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                  />
                  Refresh
                </button>
                <button type="button" onClick={signOut} className="btn btn-outline btn-sm">
                  <LuLogOut aria-hidden="true" className="h-3.5 w-3.5" />
                  Sign Out
                </button>
              </div>
            </div>

            {fetchError && (
              <p
                role="alert"
                className="mt-5 rounded-md border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400"
              >
                {fetchError}
              </p>
            )}

            {loading && messages.length === 0 ? (
              <p className="py-12 text-center text-sm text-muted">Loading messages…</p>
            ) : messages.length === 0 ? (
              <div className="card mt-6 p-8 text-center">
                <p className="text-base font-medium text-ink">No messages yet</p>
                <p className="mt-1 text-sm text-muted">
                  Contact form submissions will appear here automatically.
                </p>
              </div>
            ) : (
              <ul className="mt-6 space-y-4">
                {messages.map((m) => {
                  const gmailReply = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                    m.email
                  )}&su=${encodeURIComponent(`Re: ${m.projectType} inquiry`)}`;
                  return (
                    <li
                      key={m._id}
                      className={`card p-5 transition-colors ${
                        !m.read ? "border-l-4 border-l-accent" : ""
                      }`}
                    >
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h2 className="text-base font-bold text-ink">{m.name}</h2>
                            <span className="chip">{m.projectType}</span>
                            {!m.read && (
                              <span className="rounded bg-accent/15 px-2 py-0.5 text-[11px] font-semibold text-accent">
                                Unread
                              </span>
                            )}
                          </div>
                          <a
                            href={`mailto:${m.email}`}
                            className="mt-1 inline-block text-sm text-accent hover:underline break-all"
                          >
                            {m.email}
                          </a>
                        </div>
                        <time className="text-xs text-muted shrink-0">
                          {formatDate(m.createdAt)}
                        </time>
                      </div>

                      <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-ink">
                        {m.message}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-3">
                        <a
                          href={gmailReply}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary btn-sm"
                        >
                          <LuMail aria-hidden="true" className="h-3.5 w-3.5" /> Reply in Gmail
                        </a>
                        <a href={`mailto:${m.email}`} className="btn btn-outline btn-sm">
                          Mail App
                        </a>
                        <button
                          type="button"
                          onClick={() => toggleRead(m._id, m.read)}
                          className="btn btn-outline btn-sm"
                        >
                          <LuCheck aria-hidden="true" className="h-3.5 w-3.5" />
                          {m.read ? "Mark Unread" : "Mark Read"}
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteMessage(m._id)}
                          className="btn btn-ghost btn-sm ml-auto text-red-600 dark:text-red-400"
                          aria-label={`Delete message from ${m.name}`}
                        >
                          <LuTrash2 aria-hidden="true" className="h-3.5 w-3.5" /> Delete
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}

            {totalPages > 1 && (
              <div className="mt-8 flex items-center justify-between border-t border-line pt-4 text-sm">
                <button
                  type="button"
                  disabled={page <= 1 || loading}
                  onClick={() => loadMessages(page - 1)}
                  className="btn btn-outline btn-sm"
                >
                  Previous
                </button>
                <span className="text-muted">
                  Page {page} of {totalPages}
                </span>
                <button
                  type="button"
                  disabled={page >= totalPages || loading}
                  onClick={() => loadMessages(page + 1)}
                  className="btn btn-outline btn-sm"
                >
                  Next
                </button>
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
