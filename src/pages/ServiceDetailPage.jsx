import { useState, useEffect } from 'react';
import { SERVICES } from '../data/storedata';

const SERVICE_IMAGES = {
  standard: '/Images/service-standard.jpg',
  spa: '/Images/service-spa.jpg',
};

export default function ServiceDetailPage({
  serviceId = 'spa',
  onNavigate,
  onOpenBooking,
}) {
  const [imgError, setImgError] = useState(false);
  const service = SERVICES.find((s) => s.id === serviceId) || SERVICES[0];
  const heroImage = SERVICE_IMAGES[service.id] || '';

  useEffect(() => {
    setImgError(false);
  }, [service.id]);

  return (
    <main className="w-full bg-white flex-1">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="text-xs text-stone-500 mb-3">
          <button
            onClick={() => onNavigate('home')}
            className="hover:text-[#143d2b] cursor-pointer"
          >
            Trang chủ
          </button>{' '}
          /{' '}
          <button
            onClick={() => onNavigate('services')}
            className="hover:text-[#143d2b] cursor-pointer"
          >
            Dịch vụ
          </button>{' '}
          / <span className="text-[#143d2b] font-semibold">{service.name}</span>
        </div>

        {/* Khối Hero đầu trang: bên trái thông tin gói, bên phải khung ảnh bo góc viền kem */}
        <div className="bg-[#faf8f5] border border-stone-200/80 rounded-3xl p-6 sm:p-8 mb-6 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
          <div>
            <span className="inline-block bg-[#f4efe8] text-[#9a5b28] text-xs font-bold px-3 py-1 rounded-full mb-2.5">
              {service.highlight} • {service.duration}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#143d2b] leading-tight">
              {service.name}
            </h1>
            <p className="text-sm text-stone-600 leading-relaxed mt-2.5 mb-5">
              {service.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <div className="bg-white border border-stone-200/80 rounded-2xl px-4 py-2.5">
                <div className="text-[11px] text-stone-500">Giá tham khảo từ</div>
                <div className="text-lg font-extrabold text-[#143d2b]">{service.priceFrom}</div>
              </div>

              <button
                onClick={() => onOpenBooking(service.id)}
                className="px-6 py-3.5 rounded-full bg-[#143d2b] hover:bg-[#1f543c] text-white text-xs sm:text-sm font-bold shadow-xs transition cursor-pointer"
              >
                📅 Đặt lịch gói này ngay
              </button>
            </div>
          </div>

          <div className="w-full">
            <div className="w-full aspect-[4/3] rounded-tl-[4rem] rounded-tr-[2rem] rounded-br-[4rem] rounded-bl-2xl border-[10px] border-[#f4efe8] bg-white overflow-hidden shadow-xs flex items-center justify-center">
              {heroImage && !imgError ? (
                <img
                  src={heroImage}
                  alt={service.name}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center p-6">
                  <div className="text-6xl mb-2">{service.emoji}</div>
                  {heroImage && (
                    <div className="text-xs font-bold text-[#143d2b]">
                      Đặt ảnh vào public{heroImage}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {service.pricingTiers && (
          <div className="bg-white border border-stone-200/90 rounded-3xl p-6 sm:p-8 mb-6">
            <h2 className="text-lg font-extrabold text-[#143d2b] mb-3">
              Bảng giá theo cân nặng thú cưng
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.pricingTiers.map((tier) => (
                <div
                  key={tier.label}
                  className="flex items-center justify-between p-4 rounded-2xl bg-[#faf8f5] border border-[#e6d5c1]"
                >
                  <div>
                    <div className="font-bold text-sm text-[#143d2b]">{tier.label}</div>
                    <div className="text-xs text-stone-500">Đơn vị tính: {tier.unit}</div>
                  </div>
                  <div className="text-base font-extrabold text-[#9a5b28]">
                    {tier.price.toLocaleString('vi-VN')}₫
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-white border border-stone-200/90 rounded-3xl p-6 sm:p-8 mb-6">
          <h2 className="text-lg font-extrabold text-[#143d2b] mb-4">
            Quy trình chăm sóc chi tiết
          </h2>
          <div className="space-y-3">
            {service.steps.map((step, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#faf8f5] border border-stone-100"
              >
                <span className="w-6 h-6 rounded-full bg-[#143d2b] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {index + 1}
                </span>
                <span className="text-sm text-stone-700">{step}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => onNavigate('services')}
            className="px-5 py-2.5 rounded-full border border-stone-300 text-stone-700 hover:bg-stone-50 text-xs sm:text-sm font-bold cursor-pointer"
          >
            ← Quay lại danh sách dịch vụ
          </button>
          <button
            onClick={() => onOpenBooking(service.id)}
            className="px-6 py-3 rounded-full bg-[#143d2b] hover:bg-[#1f543c] text-white text-xs sm:text-sm font-bold transition cursor-pointer"
          >
            Đặt lịch gói này ngay
          </button>
        </div>
      </div>
    </main>
  );
}