import { motion } from 'framer-motion';

const FLOATING_BOOKS = [
  { id: 1, left: '6%', top: '14%', size: 64, rot: -12, duration: 8, color: '#D4A373' },
  { id: 2, left: '84%', top: '18%', size: 76, rot: 14, duration: 10, color: '#9B2226' },
  { id: 3, left: '15%', top: '68%', size: 58, rot: 8, duration: 9, color: '#2D6A4F' },
  { id: 4, left: '78%', top: '72%', size: 70, rot: -16, duration: 11, color: '#D4A373' },
  { id: 5, left: '48%', top: '82%', size: 52, rot: 5, duration: 7.5, color: '#64748B' }
];

export default function BookBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-gold/10 blur-[130px]" />
      <div className="absolute top-1/3 -right-40 w-[480px] h-[480px] rounded-full bg-amber-900/15 blur-[140px]" />
      <div className="absolute -bottom-32 left-1/3 w-[500px] h-[500px] rounded-full bg-emerald-900/15 blur-[140px]" />

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #D4A373 1px, transparent 1px), linear-gradient(to bottom, #D4A373 1px, transparent 1px)',
          backgroundSize: '64px 64px'
        }}
      />

      {FLOATING_BOOKS.map((book) => (
        <motion.div
          key={book.id}
          style={{ left: book.left, top: book.top }}
          initial={{ opacity: 0, y: 30 }}
          animate={{
            opacity: [0.16, 0.3, 0.16],
            y: [0, -28, 0],
            rotate: [book.rot, book.rot + 6, book.rot]
          }}
          transition={{
            duration: book.duration,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className="absolute"
        >
          <svg
            width={book.size}
            height={book.size}
            viewBox="0 0 64 64"
            fill="none"
            className="drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]"
          >
            <path
              d="M12 10C12 7.79 13.79 6 16 6H50C51.1 6 52 6.9 52 8V52C52 53.1 51.1 54 50 54H16C13.79 54 12 52.21 12 50V10Z"
              fill={book.color}
              fillOpacity="0.28"
              stroke={book.color}
              strokeWidth="2"
            />
            <path d="M18 6V54" stroke={book.color} strokeWidth="2" strokeOpacity="0.6" />
            <path d="M25 18H44M25 26H40" stroke="#F8F4EC" strokeWidth="2" strokeOpacity="0.4" strokeLinecap="round" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}