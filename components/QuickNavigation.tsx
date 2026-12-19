"use client";

import {useEffect, useRef, useState} from "react";
import Link from "next/link";
import {Search} from "lucide-react";
import {quickLinks} from "../data/developer";

const openSearchEvent = "portfolio:quick-navigation";
const syncScroll = () => document.dispatchEvent(new Event("portfolio:modal-scroll"));

export function QuickNavigationTrigger() {
  return (
    <button
      type="button"
      className="mast-search"
      aria-label="Open quick navigation"
      aria-haspopup="dialog"
      title="Quick navigation (Ctrl / Cmd + K)"
      onClick={() => document.dispatchEvent(new Event(openSearchEvent))}
    >
      <Search size={18} aria-hidden="true"/>
      <span>Search</span>
    </button>
  );
}

export default function QuickNavigation() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const filtered = quickLinks.filter(([label]) => label.toLowerCase().includes(query.trim().toLowerCase()));

  useEffect(() => {
    function open() {
      if (!dialog.current || document.querySelector("dialog[open]")) return;
      setQuery("");
      dialog.current.dataset.returnScroll=String(window.scrollY);
      dialog.current.showModal();
      input.current?.focus();
      syncScroll();
    }

    function onKey(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        open();
      }
    }

    document.addEventListener("keydown", onKey);
    document.addEventListener(openSearchEvent, open);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener(openSearchEvent, open);
    };
  }, []);

  function close() {
    dialog.current?.close();
    syncScroll();
  }

  return (
    <dialog ref={dialog} className="quick-dialog" aria-label="Quick navigation" data-lenis-prevent onClose={syncScroll}>
      <div className="quick-head">
        <input
          ref={input}
          aria-label="Search destinations"
          placeholder="Jump to…"
          value={query}
          onChange={event => setQuery(event.target.value)}
          onKeyDown={event => {
            if (event.key === "ArrowDown") {
              event.preventDefault();
              dialog.current?.querySelector<HTMLAnchorElement>("nav a")?.focus();
            }
          }}
        />
        <button type="button" onClick={close}>Close</button>
      </div>
      <nav>
        {filtered.map(([label, url]) => url==="/resume/"?<a key={label} href={url} onClick={close}>{label}</a>:<Link key={label} href={url} onClick={close}>{label}</Link>)}
        {!filtered.length && <p>No matching destinations.</p>}
      </nav>
    </dialog>
  );
}
