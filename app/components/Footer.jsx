export default function Footer() {
  return (
    <footer className="bg-white border-t mt-16">
      <div className="max-w-5xl mx-auto px-6 py-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Pashumitra — Smart Livestock Management
      </div>
    </footer>
  );
}
