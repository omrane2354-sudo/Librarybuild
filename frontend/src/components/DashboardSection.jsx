import { motion } from 'framer-motion';
import { RotateCcw, PlusCircle, History, ClipboardList } from 'lucide-react';
import { useState } from 'react';

export default function DashboardSection({ user, borrowings, allBorrowings = [], onReturn, onAddBook }) {
  const [form, setForm] = useState({
    title: '',
    author: '',
    isbn: '',
    department: 'CSE',
    courseCode: '',
    shelfLocation: '',
    totalCopies: 3
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddBook({ ...form, totalCopies: Number(form.totalCopies) });
    setForm({ title: '', author: '', isbn: '', department: 'CSE', courseCode: '', shelfLocation: '', totalCopies: 3 });
  };

  return (
    <section id="dashboard" className="max-w-6xl mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="glass-card rounded-3xl p-8"
      >
        <div className="flex items-center gap-3 mb-6">
          <History className="w-5 h-5 text-gold" />
          <h2 className="font-serif text-2xl font-bold">
            {user ? `${user.name}'s Borrowings & History` : 'Sign in to track your borrowings'}
          </h2>
        </div>

        {!user ? (
          <p className="text-sm text-parchment/60">
            Use the Sign In button above (student: <code className="text-gold">om2026@vitstudent.ac.in</code> / <code className="text-gold">password123</code>, or staff: <code className="text-gold">librarian@vit.ac.in</code> / <code className="text-gold">password123</code>).
          </p>
        ) : (
          <div className="space-y-4">
            {borrowings.length === 0 ? (
              <p className="text-sm text-parchment/60">No personal borrowing records yet.</p>
            ) : (
              borrowings.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-white/5 border border-white/10"
                >
                  <div>
                    <h4 className="font-semibold text-parchment">{item.book.title}</h4>
                    <p className="text-xs text-parchment/60">
                      Borrowed: {new Date(item.borrowedAt).toLocaleDateString()} • Due:{' '}
                      {new Date(item.dueDate).toLocaleDateString()}
                    </p>
                  </div>

                  {item.status === 'BORROWED' ? (
                    <button
                      onClick={() => onReturn(item.id)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold hover:bg-emerald-500/30 transition"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Return Book
                    </button>
                  ) : (
                    <span className="text-xs px-3 py-1 rounded-full bg-white/10 text-parchment/60">
                      Returned
                    </span>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {user?.role === 'STAFF' && (
          <>
            <form onSubmit={handleSubmit} className="mt-10 pt-8 border-t border-white/10">
              <h3 className="font-serif text-xl font-bold mb-4 flex items-center gap-2 text-gold">
                <PlusCircle className="w-5 h-5" /> Staff: Add New Book to Catalogue
              </h3>
              <div className="grid sm:grid-cols-3 gap-4">
                <input required placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm" />
                <input required placeholder="Author" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm" />
                <input required placeholder="ISBN" value={form.isbn} onChange={(e) => setForm({ ...form, isbn: e.target.value })} className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm" />
                <input required placeholder="Department (CSE)" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm" />
                <input placeholder="Course Code (CSE2001)" value={form.courseCode} onChange={(e) => setForm({ ...form, courseCode: e.target.value })} className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm" />
                <input required placeholder="Shelf (Floor 2 - R1)" value={form.shelfLocation} onChange={(e) => setForm({ ...form, shelfLocation: e.target.value })} className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm" />
                <div className="flex items-center gap-3 sm:col-span-3">
                  <label className="text-xs text-parchment/70 whitespace-nowrap">Number of Copies:</label>
                  <input
                    required
                    type="number"
                    min="1"
                    max="500"
                    value={form.totalCopies}
                    onChange={(e) => setForm({ ...form, totalCopies: e.target.value })}
                    className="w-28 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm"
                  />
                  <button type="submit" className="px-5 py-2 rounded-xl bg-gold text-ink font-semibold text-sm hover:bg-amber-200 transition">
                    Add Book
                  </button>
                </div>
              </div>
            </form>

            <div className="mt-10 pt-8 border-t border-white/10">
              <h3 className="font-serif text-xl font-bold mb-4 flex items-center gap-2 text-gold">
                <ClipboardList className="w-5 h-5" /> Staff: All Library Borrowing Entries ({allBorrowings.length})
              </h3>

              {allBorrowings.length === 0 ? (
                <p className="text-sm text-parchment/60">No borrowing entries recorded yet.</p>
              ) : (
                <div className="space-y-3">
                  {allBorrowings.map((entry) => (
                    <div
                      key={entry.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-white/5 border border-white/10"
                    >
                      <div>
                        <h4 className="font-semibold text-parchment">{entry.book.title}</h4>
                        <p className="text-xs text-gold/90 mt-0.5">
                          {entry.user?.name} ({entry.user?.regNumber || entry.user?.email}) • {entry.user?.department}
                        </p>
                        <p className="text-xs text-parchment/55 mt-0.5">
                          Borrowed: {new Date(entry.borrowedAt).toLocaleDateString()} • Due:{' '}
                          {new Date(entry.dueDate).toLocaleDateString()}
                        </p>
                      </div>

                      {entry.status === 'BORROWED' ? (
                        <button
                          onClick={() => onReturn(entry.id)}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold hover:bg-emerald-500/30 transition"
                        >
                          <RotateCcw className="w-3.5 h-3.5" /> Mark Returned
                        </button>
                      ) : (
                        <span className="text-xs px-3 py-1 rounded-full bg-white/10 text-parchment/60">
                          Returned {entry.returnedAt ? `on ${new Date(entry.returnedAt).toLocaleDateString()}` : ''}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </motion.div>
    </section>
  );
}