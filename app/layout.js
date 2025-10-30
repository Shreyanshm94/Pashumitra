// app/layout.js
import "./globals.css";
import Header from "./components/Header";

export const metadata = {
  title: "Pashumitra",
  description: "Smart livestock for farmers",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900">
        {/* Header - single place for navbar */}
        <Header />

        {/* page content container */}
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>

        <footer className="mt-12 border-t border-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-sm text-gray-500 text-center">
            © {new Date().getFullYear()} Pashumitra • Built for farmers
          </div>
        </footer>
      </body>
    </html>
  );
}
