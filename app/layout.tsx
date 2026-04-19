import "./globals.css";
import Sidebar from "./components/sidebar";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex">
        <Sidebar />

        <main className="ml-64 p-6 w-full">
          {children}
        </main>
      </body>
    </html>
  );
}