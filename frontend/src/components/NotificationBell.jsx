// Header bell: real unread badge (polled every 30 s) and a popover with the latest notifications.
import React, { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell } from "lucide-react";
import { api } from "../api/client.js";
import "./NotificationBell.css";

const POLL_MS = 30000;

// Where a notification should take the user.
function targetFor(n) {
  const team = n.team_id ? `?team=${n.team_id}` : "";
  switch (n.link_tab) {
    case "discover": return "/discover";
    case "my-teams": return `/my-teams${team}`;
    case "workspace": return `/workspace${team}`;
    case "profile": return "/profile";
    default: return null;
  }
}

function timeAgo(iso) {
  const secs = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
  if (secs < 60) return "just now";
  if (secs < 3600) return `${Math.floor(secs / 60)} min ago`;
  if (secs < 86400) return `${Math.floor(secs / 3600)} h ago`;
  return `${Math.floor(secs / 86400)} d ago`;
}

export default function NotificationBell() {
  const navigate = useNavigate();
  const wrapRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(0);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Poll the unread count; skip while the tab is hidden.
  useEffect(() => {
    let stopped = false;
    const tick = () => {
      if (document.hidden) return;
      api.get("/notifications/unread-count").then(d => { if (!stopped) setCount(d.unread_count); }, () => {});
    };
    tick();
    const timer = setInterval(tick, POLL_MS);
    document.addEventListener("visibilitychange", tick);
    return () => { stopped = true; clearInterval(timer); document.removeEventListener("visibilitychange", tick); };
  }, []);

  const loadList = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const d = await api.get("/notifications", { limit: 20 });
      setItems(d.items);
      setCount(d.unread_count);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }, []);

  // Close on outside click / Escape.
  useEffect(() => {
    if (!open) return undefined;
    const onDown = e => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false); };
    const onKey = e => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  const toggle = () => {
    if (!open) loadList();
    setOpen(o => !o);
  };

  const onClickItem = async n => {
    setOpen(false);
    if (!n.is_read) {
      setItems(list => list.map(x => (x.id === n.id ? { ...x, is_read: true } : x)));
      setCount(c => Math.max(0, c - 1));
      try { await api.post(`/notifications/${n.id}/read`); } catch { /* the next poll corrects the badge */ }
    }
    const to = targetFor(n);
    if (to) navigate(to);
  };

  const markAll = async () => {
    try {
      await api.post("/notifications/read-all");
      setItems(list => list.map(x => ({ ...x, is_read: true })));
      setCount(0);
    } catch (e) {
      setError(e);
    }
  };

  return (
    <div className="notification-wrap" ref={wrapRef}>
      <button className="icon-button notification-button" onClick={toggle} aria-label={`Notifications${count ? `, ${count} unread` : ""}`}
        aria-expanded={open}>
        <Bell size={19} />
        {count > 0 && <span className="nb-badge">{count > 99 ? "99+" : count}</span>}
      </button>
      {open && (
        <div className="notification-popover nb-popover" role="dialog" aria-label="Notifications">
          <div className="popover-title">
            Notifications <span>{count} unread</span>
          </div>
          {loading && items.length === 0 && <div className="nb-state">Loading…</div>}
          {error && <div className="nb-state nb-error">{error.message} <button className="nb-link" onClick={loadList}>Retry</button></div>}
          {!loading && !error && items.length === 0 && <div className="nb-state">You are all caught up.</div>}
          <div className="nb-list">
            {items.map(n => (
              <button key={n.id} className={`notification-row nb-row ${n.is_read ? "nb-read" : "nb-unread"}`} onClick={() => onClickItem(n)}>
                <span className="notification-dot" style={n.is_read ? { background: "#dfe4ea" } : undefined} />
                <div><b>{n.title}</b>{n.body && <small>{n.body}</small>}<small>{timeAgo(n.created_at)}</small></div>
              </button>
            ))}
          </div>
          {count > 0 && <button className="popover-link" onClick={markAll}>Mark all read</button>}
        </div>
      )}
    </div>
  );
}
