"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="rsw-status">
      <h1>This page could not be loaded.</h1>
      <button type="button" onClick={reset}>
        Try again
      </button>
    </div>
  );
}
