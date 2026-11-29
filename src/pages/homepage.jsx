import { useState } from 'react';
import { PRODUCTS, SERVICES, SELLING_CATEGORIES } from '../data/storedata';
import ProductCard from '../components/productcard';

export default function HomePage({
  onNavigate,
  onSelectProduct,
  onOpenBooking,
}) {
  const [heroImgError, setHeroImgError] = useState(false);
  const featuredProducts = PRODUCTS.filter((p) => p.featured);
  const heroImageSrc = `${import.meta.env.BASE_URL}Images/hero-banner.jpg`;

  return (
    <main className="w-full flex-1 bg-white">
      <section className="w-full bg-white border-b border-stone-100">
        <div className="w-full px-4 sm:px-8 lg:px-14 py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div>
            <span className="inline-block bg-[#f4efe8] text-[#9a5b28] text-xs sm:text-sm font-bold px-4 py-1.5 rounded-xl mb-4">
              SoftPaw - Cửa Hàng Thú Cưng & Siêu Thị Chó Mèo
            </span>

            <h1 className="text-2xl sm:text-4xl lg:text-[44px] font-extrabold text-[#143d2b] leading-[1.16] tracking-tight mb-4">
              Tất cả sản phẩm và dịch vụ dành cho thú cưng!
            </h1>

            <p className="text-sm sm:text-base text-stone-600 leading-relaxed mb-7 max-w-2xl">
              Hệ thống <strong>cửa hàng thú cưng</strong> (SoftPaw) với đầy đủ thức ăn,
              chuồng nệm, phụ kiện đồ dùng và dịch vụ tắm spa chăm sóc chất lượng, giúp bạn
              nuôi dưỡng chó mèo khỏe mạnh, vui vẻ mỗi ngày với sản phẩm chính hãng.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                onClick={() => onNavigate('shop', 'all')}
                className="px-6 py-3 rounded-full bg-[#143d2b] hover:bg-[#1f543c] text-white font-bold text-sm flex items-center gap-2 shadow-sm transition cursor-pointer"
              >
                <span>🛒</span>
                <span>Mua ngay</span>
              </button>

              <button
                onClick={() => onNavigate('services')}
                className="px-6 py-3 rounded-full bg-white hover:bg-[#faf8f5] text-[#9a5b28] border-2 border-[#e6d5c1] font-bold text-sm flex items-center gap-2 transition cursor-pointer"
              >
                <span>🛁</span>
                <span>Đặt lịch Spa & Tắm</span>
              </button>
            </div>
          </div>

          <div className="w-full">
            <div className="w-full aspect-[4/3] rounded-tl-[4.5rem] rounded-tr-[2.5rem] rounded-br-[4.5rem] rounded-bl-2xl border-[10px] border-[#f4efe8] bg-[#faf8f5] overflow-hidden shadow-xs flex items-center justify-center">
              {!heroImgError ? (
                <img
                  src={heroImageSrc}
                  alt="SoftPaw - Chăm sóc thú cưng"
                  onError={() => setHeroImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center p-6">
                  <div className="text-6xl mb-2">🐾</div>
                  <div className="text-sm font-bold text-[#143d2b]">
                    Đặt ảnh vào public/Images/hero-banner.jpg
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-white border-b border-stone-100 py-10 sm:py-12">
        <div className="w-full px-4 sm:px-8 lg:px-14">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#143d2b]">
                Chúng tôi bán những gì?
              </h2>
              <p className="text-xs sm:text-sm text-stone-500 mt-1">
                Chọn nhanh danh mục thức ăn, đồ dùng vệ sinh hoặc gói dịch vụ chăm sóc
              </p>
            </div>
            <button
              onClick={() => onNavigate('shop', 'all')}
              className="self-start sm:self-auto px-5 py-2 rounded-full bg-white border-2 border-[#e6d5c1] text-[#9a5b28] hover:bg-[#faf8f5] text-xs sm:text-sm font-bold transition cursor-pointer"
            >
              Xem tất cả →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {SELLING_CATEGORIES.map((item) => (
              <div
                key={item.title}
                onClick={() => onNavigate(item.targetPage, item.targetCategory)}
                className="bg-white rounded-3xl border border-stone-200/90 p-5 hover:border-[#143d2b] hover:shadow-md transition cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#f4efe8] flex items-center justify-center text-2xl mb-4">
                    {item.emoji}
                  </div>
                  <h3 className="font-bold text-sm sm:text-base text-[#143d2b] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed">{item.desc}</p>
                </div>
                <div className="mt-4 text-xs font-bold text-[#9a5b28]">
                  Khám phá ngay →
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-white border-b border-stone-100 py-10 sm:py-12">
        <div className="w-full px-4 sm:px-8 lg:px-14">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <span className="inline-block bg-[#f4efe8] text-[#9a5b28] text-[11px] font-bold px-3 py-1 rounded-full mb-1.5">
                Được yêu thích nhất
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#143d2b]">
                Sản phẩm nổi bật
              </h2>
            </div>
            <button
              onClick={() => onNavigate('shop', 'all')}
              className="px-4 py-2 rounded-full bg-white hover:bg-[#faf8f5] text-[#143d2b] border border-[#e6d5c1] text-xs sm:text-sm font-bold transition cursor-pointer"
            >
              Xem tất cả ({PRODUCTS.length}) →
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-5">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-10 sm:py-14">
        <div className="w-full px-4 sm:px-8 lg:px-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-block bg-[#f4efe8] text-[#9a5b28] text-xs font-bold px-3.5 py-1 rounded-full mb-2">
                SoftPaw Spa & Grooming
              </span>
              <h2 className="text-xl sm:text-3xl font-extrabold text-[#143d2b]">
                Dịch vụ của chúng tôi
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 mt-1">
                Hai gói chăm sóc chuyên biệt giúp thú cưng sạch thơm và thư giãn tối đa
              </p>
            </div>
            <button
              onClick={() => onNavigate('services')}
              className="self-start sm:self-auto px-5 py-2.5 rounded-full bg-[#143d2b] hover:bg-[#1f543c] text-white text-xs sm:text-sm font-bold cursor-pointer"
            >
              Xem trang dịch vụ →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES.map((srv) => (
              <div
                key={srv.id}
                className="bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-7 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <span className="w-12 h-12 rounded-2xl bg-[#f4efe8] flex items-center justify-center text-2xl">
                        {srv.emoji}
                      </span>
                      <div>
                        <span className="inline-block text-[11px] font-bold text-[#9a5b28] bg-[#f4efe8] px-2.5 py-0.5 rounded-full mb-1">
                          {srv.highlight}
                        </span>
                        <h3 className="font-extrabold text-base sm:text-lg text-[#143d2b]">
                          {srv.name}
                        </h3>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-[11px] text-stone-400">Chỉ từ</div>
                      <div className="font-extrabold text-base sm:text-lg text-[#143d2b]">
                        {srv.priceFrom}
                      </div>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-stone-600 mb-4">{srv.subtitle}</p>

                  <div className="space-y-2 mb-6">
                    {srv.steps.map((step, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-stone-700">
                        <span className="text-[#9a5b28] font-bold mt-0.5">✓</span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onNavigate(`service-${srv.id}`)}
                    className="text-xs sm:text-sm font-bold text-[#9a5b28] hover:underline cursor-pointer"
                  >
                    Xem quy trình & giá →
                  </button>
                  <button
                    onClick={() => onOpenBooking(srv.id)}
                    className="px-5 py-2.5 rounded-full bg-[#143d2b] hover:bg-[#1f543c] text-white text-xs sm:text-sm font-bold transition cursor-pointer"
                  >
                    Đặt hẹn ngay
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}