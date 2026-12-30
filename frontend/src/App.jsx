import { useEffect, useState } from 'react';
import { apiRequest } from './api';
import BookBackground from './components/BookBackground';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CatalogueSection from './components/CatalogueSection';
import DashboardSection from './components/DashboardSection';

export default function App() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('ALL');
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('librarybuild_token'));
  const [borrowings, setBorrowings] = useState([]);
  const [allBorrowings, setAllBorrowings] = useState([]);
  const [authModal, setAuthModal] = useState(false);
  const [email, setEmail] = useState('om2026@vitstudent.ac.in');
  const [password, setPassword] = useState('password123');
  const [toast, setToast] = useState('');

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const loadBooks = async () => {
    try {
      const params = new URLSearchParams();
      if (search) params.set('search', search);
      if (department !== 'ALL') params.set('department', department);
      const data = await apiRequest(`/books?${params.toString()}`);
      setBooks(data.books);
    } catch {
      setBooks([]);
    }
  };

  const loadBorrowings = async (activeToken, activeUser = user) => {
    if (!activeToken) return;
    try {
      const data = await apiRequest('/borrowings/my', {}, activeToken);
      setBorrowings(data.borrowings);
    } catch {
      setBorrowings([]);
    }

    if (activeUser?.role === 'STAFF') {
      try {
        const allData = await apiRequest('/borrowings/all', {}, activeToken);
        setAllBorrowings(allData.borrowings);
      } catch {
        setAllBorrowings([]);
      }
    } else {
      setAllBorrowings([]);
    }
  };

  useEffect(() => {
    loadBooks();
  }, [search, department]);

  useEffect(() => {
    if (token) loadBorrowings(token, user);
  }, [token, user]);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const data = await apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });
      localStorage.setItem('librarybuild_token', data.token);
      setToken(data.token);
      setUser(data.user);
      setAuthModal(false);
      notify(`Welcome back, ${data.user.name}`);
      loadBorrowings(data.token, data.user);
    } catch (err) {
      notify(err.message);
    }
  };

  const handleBorrow = async (bookId) => {
    if (!token) return setAuthModal(true);
    try {
      await apiRequest(`/borrowings/borrow/${bookId}`, { method: 'POST' }, token);
      notify('Book borrowed successfully!');
      loadBooks();
      loadBorrowings(token, user);
    } catch (err) {
      notify(err.message);
    }
  };

  const handleReturn = async (borrowingId) => {
    try {
      await apiRequest(`/borrowings/return/${borrowingId}`, { method: 'POST' }, token);
      notify('Book returned!');
      loadBooks();
      loadBorrowings(token, user);
    } catch (err) {
      notify(err.message);
    }
  };

  const handleAddBook = async (bookData) => {
    try {
      await apiRequest('/books', { method: 'POST', body: JSON.stringify(bookData) }, token);
      notify(`Added ${bookData.totalCopies} cop${bookData.totalCopies === 1 ? 'y' : 'ies'} to catalogue!`);
      loadBooks();
    } catch (err) {
      notify(err.message);
    }
  };

  return (
    <div className="min-h-screen relative">
      <ScrollProgress />
      <BookBackground />
      <Navbar
        user={user}
        onOpenAuth={() => setAuthModal(true)}
        onLogout={() => {
          localStorage.removeItem('librarybuild_token');
          setToken(null);
          setUser(null);
          setBorrowings([]);
          setAllBorrowings([]);
        }}
      />

      <main>
        <HeroSection />
        <CatalogueSection
          books={books}
          search={search}
          setSearch={setSearch}
          department={department}
          setDepartment={setDepartment}
          onBorrow={handleBorrow}
        />
        <DashboardSection
          user={user}
          borrowings={borrowings}
          allBorrowings={allBorrowings}
          onReturn={handleReturn}
          onAddBook={handleAddBook}
        />
      </main>

      {toast && (
        <div className="fixed bottom-6 right-6 px-4 py-3 rounded-xl bg-gold text-ink font-semibold text-sm shadow-2xl z-50">
          {toast}
        </div>
      )}

      {authModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <form onSubmit={handleLogin} className="glass-card rounded-2xl p-6 w-full max-w-sm space-y-4">
            <h3 className="font-serif text-2xl font-bold text-parchment">Sign In to LibraryBuild</h3>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="VIT Email"
              className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm"
            />
            <div className="flex gap-2">
              <button type="submit" className="flex-1 py-2.5 rounded-xl bg-gold text-ink font-semibold text-sm">
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setAuthModal(false)}
                className="px-4 py-2.5 rounded-xl bg-white/10 text-sm"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}