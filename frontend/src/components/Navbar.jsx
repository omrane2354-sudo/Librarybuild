import { BookOpen, LogOut, User } from 'lucide-react';

export default function Navbar({ user, onOpenAuth, onLogout }) {
  return (
    <header className="sticky top-0 z-40 glass-card border-b border-gold/15">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <div className="p-2 rounded-xl bg-gold/15 border border-gold/30 group-hover:scale-105 transition">
            <BookOpen className="w-5 h-5 text-gold" />
          </div>
          <div>
            <span className="font-serif text-xl font-bold tracking-wide text-parchment">
              LibraryBuild
            </span>
            <span className="block text-[11px] uppercase tracking-widest text-gold/80">
              VIT Central Library
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm text-parchment/80">
          <a href="#catalogue" className="hover:text-gold transition">Catalogue</a>
          <a href="#dashboard" className="hover:text-gold transition">My Borrowings</a>
        </nav>

        <div>
          {user ? (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold/10 border border-gold/25 text-xs">
                <User className="w-3.5 h-3.5 text-gold" />
                <span>{user.name}</span>
                <span className="px-1.5 py-0.5 rounded bg-gold/20 text-gold text-[10px] font-semibold">
                  {user.role}
                </span>
              </div>
              <button
                onClick={onLogout}
                className="p-2 rounded-lg hover:bg-white/10 text-parchment/70 hover:text-parchment transition"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="px-4 py-2 rounded-xl bg-gold text-ink font-semibold text-sm hover:bg-amber-200 transition shadow-lg shadow-gold/15"
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
}