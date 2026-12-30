import { motion } from 'framer-motion';
import { Search, BookMarked, MapPin } from 'lucide-react';

const DEPARTMENTS = ['ALL', 'CSE', 'ECE', 'MATHEMATICS'];

export default function CatalogueSection({
  books,
  search,
  setSearch,
  department,
  setDepartment,
  onBorrow
}) {
  return (
    <section id="catalogue" className="max-w-6xl mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
      >
        <div>
          <span className="text-xs uppercase tracking-widest text-gold font-semibold">
            Digital Stacks
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-1">
            Library Catalogue
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-parchment/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title, author, CSE2003..."
              className="pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-gold w-64"
            />
          </div>

          <div className="flex gap-2">
            {DEPARTMENTS.map((dept) => (
              <button
                key={dept}
                onClick={() => setDepartment(dept)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium transition ${
                  department === dept
                    ? 'bg-gold text-ink'
                    : 'bg-white/5 text-parchment/70 hover:bg-white/10'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.map((book, idx) => {
          const available = book.availableCopies > 0;
          return (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              whileHover={{ y: -6 }}
              className="glass-card rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-3">
                  <span className="px-2.5 py-1 rounded-md bg-gold/15 text-gold font-medium">
                    {book.department} {book.courseCode ? `• ${book.courseCode}` : ''}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full font-medium ${
                      available
                        ? 'bg-emerald-500/15 text-emerald-300'
                        : 'bg-rose-500/15 text-rose-300'
                    }`}
                  >
                    {available ? `${book.availableCopies} Available` : 'Out of Stock'}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-bold text-parchment leading-snug">
                  {book.title}
                </h3>
                <p className="text-sm text-parchment/60 mt-1">{book.author}</p>

                <div className="mt-4 flex items-center gap-1.5 text-xs text-parchment/50">
                  <MapPin className="w-3.5 h-3.5 text-gold/70" />
                  <span>{book.shelfLocation}</span>
                </div>
              </div>

              <button
                disabled={!available}
                onClick={() => onBorrow(book.id)}
                className={`mt-6 w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition ${
                  available
                    ? 'bg-gold text-ink hover:bg-amber-200'
                    : 'bg-white/5 text-parchment/30 cursor-not-allowed'
                }`}
              >
                <BookMarked className="w-4 h-4" />
                {available ? 'Borrow Book' : 'Currently Unavailable'}
              </button>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}