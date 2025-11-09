export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white py-6 mt-12">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-sm font-sans tracking-wide">
        <p>&copy; {new Date().getFullYear()} EZ Labs. All rights reserved.</p>
        <div className="flex space-x-4 mt-2 md:mt-0">
          <a href="#" className="hover:text-amber-300 transition">Privacy</a>
          <a href="#" className="hover:text-amber-300 transition">Terms</a>
          <a href="#" className="hover:text-amber-300 transition">Contact</a>
        </div>
      </div>
    </footer>
  );
}