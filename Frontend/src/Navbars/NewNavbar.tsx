
import { useState } from 'react';

export default function NewNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">

        <h1 className="text-2xl font-bold text-blue-400">
          Tool-selectByName
        </h1>

        <div className="hidden md:flex items-center gap-8">
          <a href="/games" className="hover:text-blue-400">Games</a>
          <a href="/tools" className="hover:text-blue-400">Tools</a>
          <a href="/about" className="hover:text-blue-400">About</a>
          <a href="/contact" className="hover:text-blue-400">Contact</a>
        </div>

        <div className="hidden md:flex gap-3">
          <a href="/login" className="px-4 py-2 rounded-lg border border-blue-400 hover:bg-blue-400">
            Login
          </a>
          <a href="/register" className="px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-600">
            Register
          </a>
        </div>

        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden px-5 pb-5 flex flex-col gap-4">
          <a href="/games" onClick={() => setMenuOpen(false)}>Games</a>
          <a href="/tools" onClick={() => setMenuOpen(false)}>Tools</a>
          <a href="/about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="/contact" onClick={() => setMenuOpen(false)}>Contact</a>

          <a href="/login" className="bg-blue-500 py-2 rounded-lg text-center">
            Login
          </a>

          <a href="/register" className="border border-blue-400 py-2 rounded-lg text-center">
            Register
          </a>
        </div>
      )}
    </nav>
  );
}
