import { useState, useEffect } from 'react';
import { SERVICES } from '../data/storedata';

export default function BookingModal({
  isOpen,
  onClose,
  defaultServiceId = 'spa',
  onBookingCreated,
  onError,
}) {
  const [booking, setBooking] = useState({
    ownerName: '',
    phone: '',
    petType: 'Chó',
    weightRange: 'Thú cưng < 5kg',
    serviceId: defaultServiceId,
    date: '',
    timeSlot: '09:30',
    note: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (defaultServiceId) {
      setBooking((prev) => ({ ...prev, serviceId: defaultServiceId }));
    }
    setErrors({});
  }, [defaultServiceId, isOpen]);

  if (!isOpen) return null;

  const currentService = SERVICES.find((s) => s.id === booking.serviceId) || SERVICES[0];
  const matchedTier =
    currentService?.pricingTiers?.find((t) => t.label === booking.weightRange) ||
    currentService?.pricingTiers?.[0];

  const handleFieldChange = (field, value) => {
    setBooking((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validateBooking = () => {
    const newErrors = {};

    if (!booking.ownerName.trim()) {
      newErrors.ownerName = 'Bạn chưa nhập tên của bạn.';
    }

    const cleanPhone = booking.phone.replace(/\s+/g, '');
    if (!cleanPhone) {
      newErrors.phone = 'Bạn chưa nhập số điện thoại.';
    } else if (!/^0\d{9}$/.test(cleanPhone)) {
      newErrors.phone = 'Số điện thoại chưa đúng (cần đủ 10 số, bắt đầu bằng số 0).';
    }

    if (!booking.date) {
      newErrors.date = 'Bạn chưa chọn ngày hẹn.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateBooking()) {
      if (onError) {
        onError('Bạn chưa điền đủ thông tin đặt hẹn!');
      }
      return;
    }

    const serviceName = currentService?.name || 'Gói dịch vụ chăm sóc';
    const priceText = matchedTier
      ? `${matchedTier.price.toLocaleString('vi-VN')}₫/${matchedTier.unit}`
      : currentService?.priceFrom || '';

    const newBooking = {
      id: 'BK-' + Date.now(),
      createdAt: new Date().toLocaleString('vi-VN'),
      ...booking,
      ownerName: booking.ownerName.trim(),
      phone: booking.phone.replace(/\s+/g, ''),
      serviceName,
      estimatedPrice: priceText,
      note: booking.note.trim(),
      status: 'Đã đặt lịch',
    };

    onBookingCreated(
      newBooking,
      `Đã đặt lịch "${serviceName}" (${booking.weightRange}) ngày ${newBooking.date} (${newBooking.timeSlot})!`
    );
    setBooking({
      ownerName: '',
      phone: '',
      petType: 'Chó',
      weightRange: 'Thú cưng < 5kg',
      serviceId: defaultServiceId || 'spa',
      date: '',
      timeSlot: '09:30',
      note: '',
    });
    setErrors({});
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 shadow-2xl max-h-[92vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <span className="inline-block text-[11px] font-bold bg-[#f4efe8] text-[#9a5b28] px-2.5 py-0.5 rounded-full mb-1">
              Đặt lịch trực tuyến
            </span>
            <h3 className="text-lg font-extrabold text-[#143d2b]">
              📅 Đặt hẹn dịch vụ chăm sóc
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-stone-100 flex items-center justify-center text-stone-500 cursor-pointer"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Tên của bạn <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                value={booking.ownerName}
                onChange={(e) => handleFieldChange('ownerName', e.target.value)}
                placeholder="Ví dụ: Phạm Minh Tuấn"
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none ${
                  errors.ownerName
                    ? 'border-red-500 ring-1 ring-red-200'
                    : 'border-stone-300 focus:border-[#143d2b]'
                }`}
              />
              {errors.ownerName && (
                <p className="text-[11px] font-medium text-red-600 mt-1">
                  ⚠️ {errors.ownerName}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Số điện thoại <span className="text-red-600">*</span>
              </label>
              <input
                type="tel"
                value={booking.phone}
                onChange={(e) => handleFieldChange('phone', e.target.value)}
                placeholder="09xx xxx xxx"
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none ${
                  errors.phone
                    ? 'border-red-500 ring-1 ring-red-200'
                    : 'border-stone-300 focus:border-[#143d2b]'
                }`}
              />
              {errors.phone && (
                <p className="text-[11px] font-medium text-red-600 mt-1">
                  ⚠️ {errors.phone}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">
              Gói dịch vụ
            </label>
            <select
              value={booking.serviceId}
              onChange={(e) => handleFieldChange('serviceId', e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:outline-none focus:border-[#143d2b]"
            >
              {SERVICES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.duration} • từ {s.priceFrom})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Thú cưng
              </label>
              <select
                value={booking.petType}
                onChange={(e) => handleFieldChange('petType', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:outline-none focus:border-[#143d2b]"
              >
                <option value="Chó">🐶 Chó</option>
                <option value="Mèo">🐱 Mèo</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Cân nặng dự kiến
              </label>
              <select
                value={booking.weightRange}
                onChange={(e) => handleFieldChange('weightRange', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:outline-none focus:border-[#143d2b]"
              >
                <option value="Thú cưng < 5kg">Thú cưng &lt; 5kg</option>
                <option value="Thú cưng ≥ 5kg">Thú cưng ≥ 5kg</option>
              </select>
            </div>
          </div>

          {matchedTier && (
            <div className="px-3.5 py-2.5 rounded-xl bg-[#faf8f5] border border-[#e6d5c1] flex items-center justify-between text-xs">
              <span className="text-stone-600">
                Đơn giá áp dụng ({matchedTier.label}):
              </span>
              <span className="font-extrabold text-[#9a5b28]">
                {matchedTier.price.toLocaleString('vi-VN')}₫ / {matchedTier.unit}
              </span>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Ngày hẹn <span className="text-red-600">*</span>
              </label>
              <input
                type="date"
                value={booking.date}
                onChange={(e) => handleFieldChange('date', e.target.value)}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none ${
                  errors.date
                    ? 'border-red-500 ring-1 ring-red-200'
                    : 'border-stone-300 focus:border-[#143d2b]'
                }`}
              />
              {errors.date && (
                <p className="text-[11px] font-medium text-red-600 mt-1">
                  ⚠️ {errors.date}
                </p>
              )}
            </div>
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Khung giờ
              </label>
              <select
                value={booking.timeSlot}
                onChange={(e) => handleFieldChange('timeSlot', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:outline-none focus:border-[#143d2b]"
              >
                <option value="09:30">09:30 Sáng</option>
                <option value="11:00">11:00 Trưa</option>
                <option value="14:30">14:30 Chiều</option>
                <option value="16:30">16:30 Chiều</option>
                <option value="18:30">18:30 Tối</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">
              Ghi chú cho kỹ thuật viên
            </label>
            <input
              type="text"
              value={booking.note}
              onChange={(e) => handleFieldChange('note', e.target.value)}
              placeholder="Ví dụ: Bé nhát nước, cần tắm nhẹ nhàng..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:border-[#143d2b]"
            />
          </div>

          <div className="flex gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-stone-300 text-stone-700 font-semibold text-sm hover:bg-stone-50 cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="flex-2 py-2.5 px-5 rounded-xl bg-[#143d2b] hover:bg-[#1f543c] text-white font-bold text-sm cursor-pointer"
            >
              Xác nhận đặt hẹn
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}