'use client';
import * as Sentry from "@sentry/nextjs";

export default function SentryExamplePage() {
  function throwError() {
    throw new Error("This is a test error for Sentry!");
  }

  return (
    <div>
      <h1>Sentry Example Page</h1>
      <button onClick={throwError}>Trigger Error</button>
    </div>
  );
}
