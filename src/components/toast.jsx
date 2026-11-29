export default function Toast({ message, type = 'success' }) {
  if (!message) return null;

  const styles = {
    success: 'bg-[#143d2b] text-white border-[#1f543c]',
    error: 'bg-rose-600 text-white border-rose-500',
    info: 'bg-[#faf8f5] text-[#143d2b] border-[#e6d5c1]',
  };

  const icons = {
    success: '✓',
    error: '!',
    info: '🐾',
  };

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-max max-w-[92vw]">
      <div
        className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl border shadow-lg text-xs sm:text-sm font-bold ${
          styles[type] || styles.success
        }`}
      >
        <span
          className={`w-6 h-6 rounded-full flex items-center justify-center text-xs shrink-0 ${
            type === 'info'
              ? 'bg-[#f4efe8] text-[#9a5b28]'
              : 'bg-white/20 text-white'
          }`}
        >
          {icons[type] || icons.success}
        </span>
        <span>{message}</span>
      </div>
    </div>
  );
}