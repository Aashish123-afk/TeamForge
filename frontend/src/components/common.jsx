// Small shared building blocks. They reuse the CSS classes from App.css so the look is unchanged.
import React, { useEffect, useState } from "react";
import { ChevronRight, X } from "lucide-react";

export function Avatar({ initials, small = false }) {
  return <div className={`avatar ${small ? "avatar-small" : ""}`}>{initials || "?"}</div>;
}

export function SectionTitle({ title, action, onAction }) {
  return (
    <div className="section-title">
      <h3>{title}</h3>
      {action && <button className="text-action" onClick={onAction}>{action} <ChevronRight size={14} /></button>}
    </div>
  );
}

export function Modal({ title, onClose, children }) {
  useEffect(() => {
    const onKey = e => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="modal" role="dialog" aria-label={title} onMouseDown={e => e.stopPropagation()}>
        <div className="modal-head"><h2>{title}</h2><button className="icon-button" onClick={onClose} aria-label="Close"><X size={18} /></button></div>
        {children}
      </div>
    </div>
  );
}

export function TagList({ items = [] }) {
  return <div className="tag-list">{items.map(s => <span key={s}>{s}</span>)}</div>;
}

/** Loading / error / empty wrapper:
 *  <StateBox loading={l} error={e} empty={list.length === 0} emptyText="..." onRetry={reload}> ...content... </StateBox> */
export function StateBox({ loading, error, empty, emptyText = "Nothing here yet.", onRetry, children }) {
  if (loading) return <div className="empty-state state-loading">Loading…</div>;
  if (error) return (
    <div className="empty-state state-error">
      {error.message || String(error)}
      {onRetry && <> <button className="small-outline" onClick={onRetry}>Retry</button></>}
    </div>
  );
  if (empty) return <div className="empty-state">{emptyText}</div>;
  return <>{children}</>;
}

/** Field-level error text from an ApiError:  <FieldError error={err} field="email" /> */
export function FieldError({ error, field }) {
  const msg = error && error.fields && error.fields[field];
  return msg ? <small className="field-error">{msg}</small> : null;
}

/** Loads data on mount and whenever deps change:
 *  const { data, loading, error, reload } = useLoad(() => api.get("/x"), [id]) */
export function useLoad(fn, deps = []) {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  const [tick, setTick] = useState(0);
  useEffect(() => {
    let cancelled = false;
    setState(s => ({ ...s, loading: true, error: null }));
    fn().then(
      data => !cancelled && setState({ data, loading: false, error: null }),
      error => !cancelled && setState({ data: null, loading: false, error })
    );
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick]);
  return { ...state, reload: () => setTick(t => t + 1) };
}
