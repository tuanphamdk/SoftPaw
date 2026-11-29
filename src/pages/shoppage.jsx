import { useState, useMemo, useRef, useEffect } from 'react';
import { PRODUCTS, PRODUCT_CATEGORIES } from '../data/storedata';
import ProductCard from '../components/productcard';

const SORT_OPTIONS = [
  { id: 'default', label: 'Mặc định', icon: '✨' },
  { id: 'price-asc', label: 'Giá: Thấp đến cao', icon: '↑' },
  { id: 'price-desc', label: 'Giá: Cao đến thấp', icon: '↓' },
];

export default function ShopPage({
  search,
  onSearchChange,
  category = 'all',
  onCategoryChange,
  onNavigateHome,
  onSelectProduct,
}) {
  const [sortBy, setSortBy] = useState('default');
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (sortRef.current && !sortRef.current.contains(e.target)) {
        setSortOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentSort =
    SORT_OPTIONS.find((opt) => opt.id === sortBy) || SORT_OPTIONS[0];

  const categoryCounts = useMemo(() => {
    return {
      all: PRODUCTS.length,
      food: PRODUCTS.filter((p) => p.category === 'food').length,
      supplies: PRODUCTS.filter((p) => p.category === 'supplies').length,
    };
  }, []);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const matchCat = category === 'all' || p.category === category;
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.variants[0].price - b.variants[0].price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.variants[0].price - a.variants[0].price);
    }
    return list;
  }, [search, category, sortBy]);

  return (
    <main className="w-full bg-white flex-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="md:hidden mb-4">
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Tìm sản phẩm, thức ăn, đồ dùng..."
            className="w-full pl-4 pr-9 py-2.5 rounded-full border border-stone-300 bg-white focus:outline-none focus:border-[#143d2b] text-sm"
          />
        </div>

        <div className="mb-5">
          <div className="text-xs text-stone-500 mb-1.5">
            <button onClick={onNavigateHome} className="hover:text-[#143d2b] cursor-pointer">
              Trang chủ
            </button>{' '}
            / <span className="text-[#143d2b] font-semibold">Sản phẩm</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#143d2b]">
              Sản phẩm cho thú cưng
            </h1>

            {/* Custom Dropdown Sắp xếp giá */}
            <div ref={sortRef} className="relative self-start sm:self-auto z-20">
              <button
                type="button"
                onClick={() => setSortOpen((prev) => !prev)}
                className={`flex items-center gap-2.5 px-4 py-2.5 rounded-full border text-xs sm:text-sm font-bold transition shadow-xs cursor-pointer ${
                  sortOpen || sortBy !== 'default'
                    ? 'bg-[#faf8f5] border-[#143d2b] text-[#143d2b]'
                    : 'bg-white border-stone-200 text-stone-700 hover:border-[#143d2b] hover:text-[#143d2b]'
                }`}
              >
                <svg
                  className="w-4 h-4 text-[#9a5b28] shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 6h18M7 12h10M10 18h4"
                  />
                </svg>
                <span className="text-stone-400 font-medium hidden xs:inline">Sắp xếp:</span>
                <span>{currentSort.label}</span>
                <svg
                  className={`w-4 h-4 text-stone-500 transition-transform duration-200 ${
                    sortOpen ? 'rotate-180 text-[#143d2b]' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {sortOpen && (
                <div className="absolute left-0 sm:left-auto sm:right-0 mt-2 w-56 bg-white rounded-2xl border border-stone-200/90 shadow-xl p-1.5 space-y-1">
                  {SORT_OPTIONS.map((option) => {
                    const isSelected = sortBy === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => {
                          setSortBy(option.id);
                          setSortOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                          isSelected
                            ? 'bg-[#143d2b] text-white'
                            : 'text-stone-700 hover:bg-[#f4efe8] hover:text-[#143d2b]'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="w-4 text-center text-xs">{option.icon}</span>
                          <span>{option.label}</span>
                        </span>
                        {isSelected && (
                          <svg
                            className="w-4 h-4 text-amber-300 shrink-0"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {PRODUCT_CATEGORIES.map((tab) => {
              const isActive = category === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onCategoryChange(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? 'bg-[#143d2b] text-white border-[#143d2b] shadow-xs'
                      : 'bg-[#faf8f5] text-[#143d2b] border-stone-200 hover:border-[#143d2b]'
                  }`}
                >
                  <span>{tab.emoji}</span>
                  <span>{tab.label}</span>
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-white text-stone-600 border border-stone-200/80'
                    }`}
                  >
                    {categoryCounts[tab.id] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="text-xs text-stone-500 mb-5">
          Hiển thị <strong className="text-[#143d2b]">{filteredProducts.length}</strong> sản phẩm
        </div>

        {filteredProducts.length === 0 ? (
          <div className="bg-[#faf8f5] rounded-3xl border border-stone-200/80 p-10 text-center">
            <div className="text-4xl mb-2">🔍</div>
            <p className="font-semibold text-stone-700">Không tìm thấy sản phẩm phù hợp</p>
            <button
              onClick={() => {
                onSearchChange('');
                onCategoryChange('all');
                setSortBy('default');
              }}
              className="mt-4 px-5 py-2.5 rounded-full bg-[#143d2b] text-white text-xs sm:text-sm font-bold hover:bg-[#1f543c] cursor-pointer"
            >
              Xem tất cả sản phẩm
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}