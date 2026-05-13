import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TruckLedger",
  description: "Trucking expense, load, receipt, fuel, and DEF tracking."
};

const navItems = [
  ["Dashboard", "/dashboard"],
  ["Loads", "/loads"],
  ["Expenses", "/expenses"],
  ["Fuel", "/fuel"],
  ["DEF", "/def"],
  ["Receipts", "/receipts"],
  ["Reports", "/reports"],
  ["Settings", "/settings"]
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <main className="main-shell">
          <aside className="sidebar">
            <h1>TruckLedger</h1>
            <p>Run the numbers before the road eats them.</p>
            <nav className="nav">
              {navItems.map(([label, href]) => (
                <a key={href} href={href}>{label}</a>
              ))}
            </nav>
          </aside>
          <section className="content">{children}</section>
        </main>
      </body>
    </html>
  );
}
