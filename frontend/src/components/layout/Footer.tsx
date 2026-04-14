export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10 mt-auto">
      <div className="container mx-auto px-6 max-w-6xl text-center text-sm text-text-secondary">
        &copy; {new Date().getFullYear()} HOOWNS Digital Architecture. All rights reserved.
      </div>
    </footer>
  );
}
