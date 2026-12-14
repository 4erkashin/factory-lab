import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Alt+Shift",
  description: "Cover letters for job seekers, written by AI.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
