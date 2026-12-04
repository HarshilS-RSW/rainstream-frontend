"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent, ReactNode } from "react";
import { serviceModalHash } from "@/lib/site";

type ModalState = "hidden" | "open" | "closing";

/** Matches the theme's rsw-slideUp animation. */
const closeAnimationMs = 400;

function isPlainLeftClick(event: MouseEvent) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

/**
 * The theme's full-screen "Start a Project" modal (#service-modal). Any link ending in #service-modal opens it,
 * and visiting a URL with that hash opens it on load. Content mounts on first open and stays for quick reopen.
 */
export function ServiceModal({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ModalState>("hidden");
  const [mounted, setMounted] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);

  const open = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    setMounted(true);
    setState("open");
  }, []);

  const close = useCallback(() => {
    setState((current) => (current === "open" ? "closing" : current));
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      setState("hidden");
      if (window.location.hash === serviceModalHash) {
        window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
      }
    }, closeAnimationMs);
  }, []);

  useEffect(() => {
    const syncWithHash = () => {
      if (window.location.hash === serviceModalHash) open();
      else close();
    };
    const onLinkClick = (event: MouseEvent) => {
      if (event.defaultPrevented || !isPlainLeftClick(event)) return;
      const link = (event.target as Element | null)?.closest?.("a");
      if (!link || link.hash !== serviceModalHash) return;
      event.preventDefault();
      if (window.location.hash !== serviceModalHash) {
        window.history.pushState(window.history.state, "", serviceModalHash);
      }
      open();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && window.location.hash === serviceModalHash) close();
    };
    const initial = window.setTimeout(() => {
      if (window.location.hash === serviceModalHash) open();
    });

    window.addEventListener("hashchange", syncWithHash);
    document.addEventListener("click", onLinkClick, true);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(initial);
      window.clearTimeout(closeTimer.current);
      window.removeEventListener("hashchange", syncWithHash);
      document.removeEventListener("click", onLinkClick, true);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  const onBackdropClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) close();
  };

  const stateClass = state === "open" ? " rsw-modal--active" : state === "closing" ? " rsw-modal--closed" : "";

  return (
    <div
      id="service-modal"
      className={`rsw-modal${stateClass}`}
      style={{ display: state === "hidden" ? "none" : "flex" }}
      role="dialog"
      aria-modal="true"
      aria-label="Start a project"
      aria-hidden={state !== "open"}
      onClick={onBackdropClick}
    >
      <div className="rsw-modal__content">
        <a
          href="#"
          className="rsw-modal__close"
          aria-label="Close"
          onClick={(event) => {
            event.preventDefault();
            close();
          }}
        >
          &times;
        </a>
        <div id="modal-content-container">{mounted ? children : null}</div>
      </div>
    </div>
  );
}
