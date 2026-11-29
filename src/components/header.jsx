import { useState, useRef } from 'react';
import { SERVICES } from '../data/storedata';

const LOGO_IMAGE = '/Images/logo.png';

export default function Header({
  activePage,
  onNavigate,
  search,
  onSearchChange,
  onSearchSubmit,
  onEmptySearch,
  totalItems,
  onOpenCart,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const desktopInputRef = useRef(null);
  const mobileInputRef = useRef(null);

  const go = (page) => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
    onNavigate(page);
  };

  const handleFormSubmit = (e, isMobile = false) => {
    e.preventDefault();
    if (!search.trim()) {
      if (isMobile) {
        mobileInputRef.current?.focus();
      } else {
        desktopInputRef.current?.focus();
      }
      onEmptySearch?.();
      return;
    }
    setMobileMenuOpen(false);
    setOpenDropdown(null);
    onSearchSubmit(search.trim());
  };

  const isProductActive = activePage === 'shop';
  const isServiceActive = ['services', 'service-standard', 'service-spa'].includes(activePage);

  return (
    <header className="bg-[#143d2b] text-white sticky top-0 z-30 shadow-md">
      <div className="w-full px-4 sm:px-8 lg:px-14 pt-3.5 pb-2.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            aria-label="Mở menu"
          >
            ☰
          </button>
          <button
            onClick={() => go('home')}
            className="flex items-center cursor-pointer shrink-0 group"
            aria-label="Trang chủ SoftPaw"
          >
            <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white border-2 border-[#e6d5c1] shadow-sm overflow-hidden flex items-center justify-center group-hover:scale-105 transition-transform">
              <img
                src={LOGO_IMAGE}
                alt="Logo SoftPaw"
                className="w-full h-full object-cover"
              />
            </span>
          </button>
        </div>

        <form
          onSubmit={(e) => handleFormSubmit(e, false)}
          className="hidden md:flex flex-1 max-w-2xl items-center gap-2"
        >
          <div className="relative flex-1">
            <input
              ref={desktopInputRef}
              type="text"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Tìm kiếm sản phẩm, thức ăn, dịch vụ spa..."
              className="w-full pl-5 pr-10 py-2.5 rounded-full bg-white text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-300 text-sm shadow-xs"
            />
            {search && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 text-sm cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>
          <button
            type="submit"
            className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center text-amber-200 transition cursor-pointer"
            aria-label="Tìm kiếm"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
            </svg>
          </button>
        </form>

        <div className="flex items-center gap-3">
          <button
            onClick={() => go('history')}
            className={`hidden sm:flex items-center gap-2 px-4 py-2 rounded-full font-bold text-xs sm:text-sm transition shadow-xs cursor-pointer ${
              activePage === 'history'
                ? 'bg-amber-200 text-[#143d2b]'
                : 'bg-white text-[#143d2b] hover:bg-amber-50'
            }`}
          >
            <span>Lịch sử đặt</span>
            <span>📋</span>
          </button>

          <button
            onClick={onOpenCart}
            className="relative p-2 rounded-full hover:bg-white/10 transition cursor-pointer"
            aria-label="Giỏ hàng"
          >
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6h13M10 21a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z" />
            </svg>
            <span className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 bg-[#9a5b28] text-white text-[11px] font-bold rounded-full flex items-center justify-center shadow">
              {totalItems}
            </span>
          </button>
        </div>
      </div>

      <form onSubmit={(e) => handleFormSubmit(e, true)} className="md:hidden px-4 pb-3">
        <div className="relative flex items-center gap-2">
          <div className="relative flex-1">
            <input
              ref={mobileInputRef}
              type="text"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Tìm sản phẩm hoặc dịch vụ spa..."
              className="w-full pl-4 pr-9 py-2 rounded-full bg-white text-stone-800 placeholder-stone-400 text-sm focus:outline-none"
            />
            {search && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 text-sm"
              >
                ✕
              </button>
            )}
          </div>
          <button
            type="submit"
            className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center text-amber-200 shrink-0"
            aria-label="Tìm kiếm"
          >
            🔍
          </button>
        </div>
      </form>

      <nav className="hidden md:block border-t border-white/10">
        <div className="w-full px-4 sm:px-8 lg:px-14 flex items-center justify-center gap-9 h-11 text-sm font-semibold">
          <button
            onClick={() => go('home')}
            className={`h-full px-2 border-b-2 transition cursor-pointer ${
              activePage === 'home'
                ? 'border-amber-300 text-amber-200'
                : 'border-transparent text-white/95 hover:text-amber-100'
            }`}
          >
            Trang chủ
          </button>

          <button
            onClick={() => go('shop')}
            className={`h-full px-2 border-b-2 transition cursor-pointer ${
              isProductActive
                ? 'border-amber-300 text-amber-200'
                : 'border-transparent text-white/95 hover:text-amber-100'
            }`}
          >
            Sản phẩm
          </button>

          <div
            className="relative h-full flex items-center"
            onMouseEnter={() => setOpenDropdown('services')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              onClick={() => go('services')}
              className={`h-full px-2 border-b-2 flex items-center gap-1.5 transition cursor-pointer ${
                isServiceActive
                  ? 'border-amber-300 text-amber-200'
                  : 'border-transparent text-white/95 hover:text-amber-100'
              }`}
            >
              <span>Dịch vụ</span>
              <span className="text-[10px] opacity-80">⌄</span>
            </button>

            {openDropdown === 'services' && (
              <div className="absolute left-0 top-full w-80 bg-white text-stone-800 rounded-2xl shadow-xl border border-stone-100 py-2.5 z-40">
                {SERVICES.map((srv) => (
                  <button
                    key={srv.id}
                    onClick={() => go(`service-${srv.id}`)}
                    className="w-full px-4 py-2.5 text-left hover:bg-[#f4efe8] flex items-start gap-3 transition cursor-pointer"
                  >
                    <span className="w-9 h-9 rounded-xl bg-[#f4efe8] flex items-center justify-center text-lg shrink-0">
                      {srv.emoji}
                    </span>
                    <div>
                      <div className="font-bold text-sm text-[#143d2b]">{srv.name}</div>
                      <div className="text-[11px] text-stone-500">
                        Từ {srv.priceFrom} • {srv.duration}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => go('history')}
            className={`h-full px-2 border-b-2 transition cursor-pointer ${
              activePage === 'history'
                ? 'border-amber-300 text-amber-200'
                : 'border-transparent text-white/95 hover:text-amber-100'
            }`}
          >
            Lịch sử
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white text-stone-800 border-t border-stone-200 px-4 py-3 space-y-2 shadow-lg">
          <button
            onClick={() => go('home')}
            className={`block w-full text-left px-3 py-2 rounded-xl text-sm font-bold ${
              activePage === 'home' ? 'bg-[#f4efe8] text-[#143d2b]' : 'text-stone-700'
            }`}
          >
            Trang chủ
          </button>

          <div className="border-t border-stone-100 pt-2">
            <button
              onClick={() => go('shop')}
              className={`block w-full text-left px-3 py-2 rounded-xl text-sm font-bold ${
                activePage === 'shop' ? 'bg-[#f4efe8] text-[#143d2b]' : 'text-stone-700'
              }`}
            >
              Sản phẩm
            </button>
          </div>

          <div className="border-t border-stone-100 pt-2">
            <button
              onClick={() => go('services')}
              className={`block w-full text-left px-3 py-2 rounded-xl text-sm font-bold ${
                activePage === 'services' ? 'bg-[#f4efe8] text-[#143d2b]' : 'text-stone-700'
              }`}
            >
              Dịch vụ (Tổng quan)
            </button>
            <div className="pl-4 mt-1 space-y-1">
              <button
                onClick={() => go('service-standard')}
                className="block w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium text-stone-600 hover:bg-[#f4efe8]"
              >
                🛁 Gói Tắm vệ sinh tiêu chuẩn
              </button>
              <button
                onClick={() => go('service-spa')}
                className="block w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium text-stone-600 hover:bg-[#f4efe8]"
              >
                🌿 Gói Spa thư giãn nhẹ
              </button>
            </div>
          </div>

          <div className="border-t border-stone-100 pt-2">
            <button
              onClick={() => go('history')}
              className={`block w-full text-left px-3 py-2 rounded-xl text-sm font-bold ${
                activePage === 'history' ? 'bg-[#f4efe8] text-[#143d2b]' : 'text-stone-700'
              }`}
            >
              📋 Lịch sử đơn & dịch vụ
            </button>
          </div>
        </div>
      )}
    </header>
  );
}