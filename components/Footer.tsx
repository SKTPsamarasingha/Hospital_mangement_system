export default function Footer() {
  return (
    <footer className="mt-16 border-t bg-white">
      <div className="container flex flex-col items-center justify-between gap-4 py-6 text-xs text-slate-500 md:flex-row">
        <p>&copy; {new Date().getFullYear()} CityCare Hospital. All rights reserved.</p>
        <p>Built with Next.js, MongoDB, and Tailwind CSS.</p>
      </div>
    </footer>
  );
}

