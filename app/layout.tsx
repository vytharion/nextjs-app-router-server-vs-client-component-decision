import type { ReactNode } from "react";

export const metadata = {
  title: "Server vs client decision",
  description:
    "A small dashboard that mixes Server Components, client leaves, and Server Actions.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          fontFamily:
            "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
          margin: 0,
          padding: "2rem",
          maxWidth: "720px",
          marginInline: "auto",
        }}
      >
        {children}
      </body>
    </html>
  );
}
