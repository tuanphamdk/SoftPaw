export default function Footer({ onNavigate }) {
  return (
    <footer className="w-full bg-[#143d2b] text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-14 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-xs sm:text-sm">
        <div>
          <div className="font-black text-lg tracking-wider text-amber-200 mb-2">
            SOFTPAW
          </div>
          <p className="text-white/80 leading-relaxed">
            Cửa hàng sản phẩm và dịch vụ tắm spa chăm sóc chó mèo tận tâm, an toàn và tiện lợi.
          </p>
        </div>

        <div>
          <div className="font-bold text-amber-200 mb-2.5">Điều hướng nhanh</div>
          <ul className="space-y-1.5 text-white/85">
            <li>
              <button
                onClick={() => onNavigate('home')}
                className="hover:text-amber-200 cursor-pointer"
              >
                Trang chủ
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('shop', 'all')}
                className="hover:text-amber-200 cursor-pointer"
              >
                Sản phẩm
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('services')}
                className="hover:text-amber-200 cursor-pointer"
              >
                Dịch vụ Spa &amp; Tắm
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('history')}
                className="hover:text-amber-200 cursor-pointer"
              >
                Lịch sử đặt
              </button>
            </li>
          </ul>
        </div>

        <div>
          <div className="font-bold text-amber-200 mb-2.5">Liên hệ &amp; Cửa hàng</div>
          <p className="text-white/85">
            Địa chỉ: Số 68 Phố Miêu Nha, Phường Tây Mỗ, Quận Nam Từ Liêm, Hà Nội.
          </p>
          <p className="text-white/85 mt-1">Hotline: 1900 2100</p>
          <p className="text-white/70 text-xs mt-3">
            © {new Date().getFullYear()} SoftPaw. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}