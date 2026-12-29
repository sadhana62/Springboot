import "./globals.css";

export const metadata = {
  title: "Vendra — Vendor management, made clear",
  description:
    "One calm, clear place to manage your vendors, partnerships, and procurement.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="app-body">{children}</body>
    </html>
  );
}
