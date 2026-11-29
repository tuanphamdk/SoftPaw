import { useMemo } from 'react';
import { PRODUCTS, SERVICES } from '../data/storedata';
import ProductCard from '../components/productcard';

export default function SearchPage({
  query,
  onSearchSubmit,
  onNavigate,
  onSelectProduct,
  onOpenBooking,
}) {
  const q = query.trim().toLowerCase();

  const matchedServices = useMemo(() => {
    if (!q) return [];
    return SERVICES.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.highlight.toLowerCase().includes(q) ||
        s.subtitle.toLowerCase().includes(q) ||
        s.steps.some((step) => step.toLowerCase().includes(q)) ||
        q.includes('spa') ||
        q.includes('tắm') ||
        q.includes('dịch vụ')
    );
  }, [q]);

  const matchedProducts = useMemo(() => {
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q))
    );
  }, [q]);

  const totalResults = matchedServices.length + matchedProducts.length;

  return (
    <main className="w-full bg-white flex-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="text-xs text-stone-500 mb-2">
          <button
            onClick={() => onNavigate('home')}
            className="hover:text-[#143d2b] cursor-pointer"
          >
            Trang chủ
          </button>{' '}
          / <span className="text-[#143d2b] font-semibold">Kết quả tìm kiếm</span>
        </div>

        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#143d2b]">
            Kết quả cho “{query}”
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Tìm thấy <strong className="text-[#143d2b]">{totalResults}</strong> kết quả phù hợp
            {matchedServices.length > 0 && ` (${matchedServices.length} dịch vụ)`}
            {matchedProducts.length > 0 && ` (${matchedProducts.length} sản phẩm)`}
          </p>
        </div>

        {totalResults === 0 ? (
          <div className="bg-[#faf8f5] rounded-3xl border border-stone-200/80 p-10 text-center">
            <div className="text-4xl mb-2">🔍</div>
            <p className="font-bold text-stone-800 text-base">
              Không tìm thấy sản phẩm hay dịch vụ nào khớp với “{query}”
            </p>
            <p className="text-xs sm:text-sm text-stone-500 mt-1 mb-5">
              Thử tìm với từ khóa khác như: <strong>spa</strong>, <strong>tắm</strong>,{' '}
              <strong>pate</strong>, <strong>cát đậu nành</strong>, <strong>lược</strong>...
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={() => onNavigate('shop', 'all')}
                className="px-5 py-2.5 rounded-full bg-[#143d2b] text-white text-xs sm:text-sm font-bold hover:bg-[#1f543c] cursor-pointer"
              >
                Xem tất cả sản phẩm
              </button>
              <button
                onClick={() => onNavigate('services')}
                className="px-5 py-2.5 rounded-full bg-white border border-[#143d2b] text-[#143d2b] text-xs sm:text-sm font-bold hover:bg-[#f4efe8] cursor-pointer"
              >
                Xem dịch vụ Spa
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-10">
            {/* Nhóm kết quả Dịch vụ (Spa / Tắm) */}
            {matchedServices.length > 0 && (
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg sm:text-xl font-extrabold text-[#143d2b] flex items-center gap-2">
                    <span>🛁 Dịch vụ Spa &amp; Tắm</span>
                    <span className="text-xs font-bold bg-[#f4efe8] text-[#9a5b28] px-2.5 py-0.5 rounded-full">
                      {matchedServices.length}
                    </span>
                  </h2>
                  <button
                    onClick={() => onNavigate('services')}
                    className="text-xs sm:text-sm font-bold text-[#9a5b28] hover:underline cursor-pointer"
                  >
                    Xem bảng giá Spa →
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {matchedServices.map((srv) => (
                    <div
                      key={srv.id}
                      className="bg-[#faf8f5] rounded-3xl border border-stone-200/90 p-5 sm:p-6 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="text-3xl">{srv.emoji}</span>
                          <span className="text-[11px] font-bold bg-white text-[#9a5b28] border border-stone-200/80 px-3 py-1 rounded-full">
                            {srv.duration} • từ {srv.priceFrom}
                          </span>
                        </div>
                        <h3 className="text-base sm:text-lg font-extrabold text-[#143d2b] mb-1.5">
                          {srv.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mb-4">
                          {srv.subtitle}
                        </p>
                      </div>

                      <div className="flex gap-2.5">
                        <button
                          onClick={() => onNavigate(`service-${srv.id}`)}
                          className="flex-1 py-2.5 px-4 rounded-full bg-white border border-[#143d2b] text-[#143d2b] hover:bg-[#f4efe8] text-xs sm:text-sm font-bold transition cursor-pointer"
                        >
                          Xem quy trình
                        </button>
                        <button
                          onClick={() => onOpenBooking(srv.id)}
                          className="flex-1 py-2.5 px-4 rounded-full bg-[#143d2b] hover:bg-[#1f543c] text-white text-xs sm:text-sm font-bold transition cursor-pointer"
                        >
                          Đặt lịch ngay
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Nhóm kết quả Sản phẩm */}
            {matchedProducts.length > 0 && (
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg sm:text-xl font-extrabold text-[#143d2b] flex items-center gap-2">
                    <span>🛍️ Sản phẩm phù hợp</span>
                    <span className="text-xs font-bold bg-[#f4efe8] text-[#9a5b28] px-2.5 py-0.5 rounded-full">
                      {matchedProducts.length}
                    </span>
                  </h2>
                  <button
                    onClick={() => onNavigate('shop', 'all')}
                    className="text-xs sm:text-sm font-bold text-[#9a5b28] hover:underline cursor-pointer"
                  >
                    Xem toàn bộ cửa hàng →
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
                  {matchedProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onSelectProduct={onSelectProduct}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </main>
  );
}