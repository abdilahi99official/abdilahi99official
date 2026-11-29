"use client";

type GlobalErrorProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

/** Minimal fallback for failures in the root layout; it does not depend on app CSS. */
export default function GlobalError({ retry }: GlobalErrorProps) {
  return (
    <html lang="en">
      <body>
        <main
          role="alert"
          style={{
            alignItems: "center",
            display: "flex",
            flexDirection: "column",
            fontFamily: "system-ui, sans-serif",
            gap: "1rem",
            justifyContent: "center",
            margin: "0 auto",
            minHeight: "100vh",
            padding: "2rem",
            textAlign: "center",
          }}
        >
          <h1 style={{ fontSize: "1.5rem", margin: 0 }}>Developer OS is temporarily unavailable</h1>
          <p style={{ color: "#666", margin: 0, maxWidth: "32rem" }}>
            We could not load the application. Please try again in a moment.
          </p>
          <button
            onClick={retry}
            style={{ cursor: "pointer", font: "inherit", padding: "0.5rem 1rem" }}
            type="button"
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
