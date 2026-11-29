import { useState } from 'react';
import { formatVND } from '../data/storedata';

export default function HistoryPage({
  orders = [],
  bookings = [],
  onDeleteOrder,
  onDeleteBooking,
  onNavigate,
  onShowToast,
}) {
  const [tab, setTab] = useState('orders');

  const handleRemoveOrder = (id) => {
    onDeleteOrder(id);
    onShowToast('Đã xóa đơn hàng khỏi danh sách phiên này.', 'success');
  };

  const handleRemoveBooking = (id) => {
    onDeleteBooking(id);
    onShowToast('Đã xóa lịch dịch vụ khỏi danh sách phiên này.', 'success');
  };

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
          / <span className="text-[#143d2b] font-semibold">Lịch sử đơn hàng & Dịch vụ</span>
        </div>

        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#143d2b]">
            Lịch sử đã đặt
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Danh sách trong phiên làm việc hiện tại — tải lại trang sẽ làm mới lại.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 mb-6">
          <button
            onClick={() => setTab('orders')}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold border transition cursor-pointer ${
              tab === 'orders'
                ? 'bg-[#143d2b] text-white border-[#143d2b]'
                : 'bg-white text-[#143d2b] border-stone-200 hover:border-[#143d2b]'
            }`}
          >
            🛍️ Đơn hàng đã đặt ({orders.length})
          </button>
          <button
            onClick={() => setTab('bookings')}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold border transition cursor-pointer ${
              tab === 'bookings'
                ? 'bg-[#143d2b] text-white border-[#143d2b]'
                : 'bg-white text-[#143d2b] border-stone-200 hover:border-[#143d2b]'
            }`}
          >
            🛁 Dịch vụ đã đặt ({bookings.length})
          </button>
        </div>

        {tab === 'orders' ? (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="bg-[#faf8f5] rounded-3xl border border-stone-200/80 p-10 text-center">
                <div className="text-4xl mb-2">📦</div>
                <p className="text-sm font-semibold text-stone-700">
                  Chưa có đơn hàng nào trong phiên này.
                </p>
                <button
                  onClick={() => onNavigate('shop')}
                  className="mt-4 px-5 py-2.5 rounded-full bg-[#143d2b] hover:bg-[#1f543c] text-white text-xs sm:text-sm font-bold cursor-pointer"
                >
                  Đi mua sản phẩm
                </button>
              </div>
            ) : (
              orders.map((order) => (
                <div
                  key={order.id}
                  className="bg-white rounded-3xl border border-stone-200/90 p-5 shadow-xs space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-100">
                    <div>
                      <span className="font-bold text-sm text-[#143d2b]">{order.id}</span>
                      <span className="text-xs text-stone-400 ml-2.5">{order.createdAt}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold bg-[#f4efe8] text-[#9a5b28] px-3 py-1 rounded-full">
                        {order.status}
                      </span>
                      <button
                        onClick={() => handleRemoveOrder(order.id)}
                        className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                      >
                        Xóa
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-stone-600">
                    <div>
                      <strong>Người nhận:</strong> {order.fullName} ({order.phone})
                    </div>
                    <div>
                      <strong>Hình thức:</strong>{' '}
                      {order.deliveryMethod === 'pickup' ? 'Tự đến lấy' : 'Giao tận nơi'}
                    </div>
                    <div className="sm:col-span-2">
                      <strong>Địa chỉ:</strong> {order.address}
                    </div>
                    {order.note && (
                      <div className="sm:col-span-2">
                        <strong>Ghi chú:</strong> {order.note}
                      </div>
                    )}
                  </div>

                  <div className="bg-[#faf8f5] rounded-2xl p-3.5 space-y-1.5">
                    {order.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between text-xs text-stone-700"
                      >
                        <span>
                          {item.emoji} {item.name} ({item.variantLabel}) ×{' '}
                          <strong>{item.qty}</strong>
                        </span>
                        <span className="font-semibold text-[#143d2b]">
                          {formatVND(item.price * item.qty)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-end items-center gap-2 pt-1">
                    <span className="text-xs text-stone-500">Tổng đơn:</span>
                    <span className="text-base font-extrabold text-[#9a5b28]">
                      {formatVND(order.totalPrice)}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.length === 0 ? (
              <div className="bg-[#faf8f5] rounded-3xl border border-stone-200/80 p-10 text-center">
                <div className="text-4xl mb-2">🛁</div>
                <p className="text-sm font-semibold text-stone-700">
                  Chưa có lịch dịch vụ nào trong phiên này.
                </p>
                <button
                  onClick={() => onNavigate('services')}
                  className="mt-4 px-5 py-2.5 rounded-full bg-[#143d2b] hover:bg-[#1f543c] text-white text-xs sm:text-sm font-bold cursor-pointer"
                >
                  Xem gói dịch vụ & Đặt lịch
                </button>
              </div>
            ) : (
              bookings.map((bk) => (
                <div
                  key={bk.id}
                  className="bg-white rounded-3xl border border-stone-200/90 p-5 shadow-xs space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-stone-100">
                    <div>
                      <span className="font-bold text-sm text-[#143d2b]">
                        {bk.serviceName}
                      </span>
                      <span className="text-xs text-stone-400 ml-2">({bk.id})</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold bg-[#f4efe8] text-[#9a5b28] px-3 py-1 rounded-full">
                        {bk.status}
                      </span>
                      <button
                        onClick={() => handleRemoveBooking(bk.id)}
                        className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                      >
                        Xóa
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-stone-600">
                    <div>
                      <strong>Khách hàng:</strong> {bk.ownerName} ({bk.phone})
                    </div>
                    <div>
                      <strong>Thú cưng:</strong> {bk.petType} • {bk.weightRange}
                    </div>
                    <div>
                      <strong>Ngày & Giờ hẹn:</strong> {bk.date} lúc {bk.timeSlot}
                    </div>
                    <div>
                      <strong>Tạo lúc:</strong> {bk.createdAt}
                    </div>
                    {bk.note && (
                      <div className="sm:col-span-2">
                        <strong>Ghi chú:</strong> {bk.note}
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </main>
  );
}