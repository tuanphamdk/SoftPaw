import { useState, useEffect, useMemo } from 'react';
import { SERVICES, formatVND } from '../data/storedata';

const TIME_SLOTS = [
  
  '09:30 Sáng',
  '10:30 Trưa',
  '14:00 Chiều',
  '15:30 Chiều',
  '17:00 Chiều',
  '18:30 Tối',
  "20:00 Tối",
];

export default function BookingModal({
  isOpen,
  onClose,
  defaultServiceId = 'spa',
  onBookingCreated,
  onError,
}) {
  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], []);

  const [form, setForm] = useState({
    customerName: '',
    phone: '',
    serviceId: defaultServiceId,
    petType: 'Chó',
    weightTierIdx: 0,
    date: todayStr,
    timeSlot: '09:30 Sáng',
    note: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      setForm((prev) => ({
        ...prev,
        serviceId: defaultServiceId || 'spa',
        weightTierIdx: 0,
        date: prev.date || todayStr,
      }));
      setErrors({});
    }
  }, [isOpen, defaultServiceId, todayStr]);

  if (!isOpen) return null;

  const selectedService =
    SERVICES.find((s) => s.id === form.serviceId) || SERVICES[1] || SERVICES[0];
  const tiers = selectedService.pricingTiers || [];
  const activeTier = tiers[form.weightTierIdx] || tiers[0] || {
    label: 'Tiêu chuẩn',
    price: 190000,
    unit: 'Lượt',
  };

  const handleFieldChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.customerName.trim()) {
      nextErrors.customerName = 'Bạn chưa nhập tên của bạn.';
    }
    const cleanPhone = form.phone.replace(/\s+/g, '');
    if (!cleanPhone) {
      nextErrors.phone = 'Bạn chưa nhập số điện thoại liên hệ.';
    } else if (!/^0\d{9}$/.test(cleanPhone)) {
      nextErrors.phone = 'Số điện thoại cần đủ 10 số và bắt đầu bằng số 0.';
    }
    if (!form.date) {
      nextErrors.date = 'Bạn chưa chọn ngày hẹn.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      onError?.('Vui lòng kiểm tra lại các thông tin bắt buộc nhé!');
      return;
    }

    const newBooking = {
      id: 'BK-' + Date.now(),
      createdAt: new Date().toLocaleString('vi-VN'),
      customerName: form.customerName.trim(),
      phone: form.phone.replace(/\s+/g, ''),
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      petType: form.petType,
      weightLabel: activeTier.label,
      price: activeTier.price,
      date: form.date,
      timeSlot: form.timeSlot,
      note: form.note.trim(),
      status: 'Đã đặt lịch',
    };

    onBookingCreated?.(
      newBooking,
      `Đặt lịch ${selectedService.name} (${form.date} • ${form.timeSlot}) thành công!`
    );
    setForm({
      customerName: '',
      phone: '',
      serviceId: defaultServiceId || 'spa',
      petType: 'Chó',
      weightTierIdx: 0,
      date: todayStr,
      timeSlot: '09:30 Sáng',
      note: '',
    });
    setErrors({});
    onClose?.();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-x-hidden">
      <div className="bg-[#faf8f5] w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl border border-[#e6d5c1] shadow-2xl max-h-[90dvh] flex flex-col overflow-hidden min-w-0">
        <div className="px-5 sm:px-6 pt-5 pb-3.5 bg-white border-b border-stone-200/80 flex items-start justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <span className="inline-block bg-[#f4efe8] text-[#9a5b28] text-[11px] font-bold px-3 py-0.5 rounded-full mb-1.5">
              Đặt lịch trực tuyến
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#143d2b] flex items-center gap-2 leading-snug">
              <span>📅</span>
              <span>Đặt hẹn dịch vụ chăm sóc</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#faf8f5] hover:bg-[#f4efe8] text-stone-500 hover:text-stone-800 flex items-center justify-center text-sm font-bold transition cursor-pointer shrink-0"
            aria-label="Đóng"
          >
            ✕
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex-1 overflow-y-auto px-5 sm:px-6 py-4 space-y-3.5 min-w-0"
        >
          <div className="min-w-0">
            <label className="block text-xs font-bold text-[#143d2b] mb-1">
              Tên của bạn <span className="text-[#9a5b28]">*</span>
            </label>
            <input
              type="text"
              value={form.customerName}
              onChange={(e) => handleFieldChange('customerName', e.target.value)}
              placeholder="Ví dụ: Nguyen Van A"
              className={`w-full min-w-0 px-3.5 py-2.5 rounded-xl border bg-white text-sm text-stone-800 placeholder-stone-400 focus:outline-none ${
                errors.customerName
                  ? 'border-red-500 ring-1 ring-red-200'
                  : 'border-stone-300 focus:border-[#143d2b]'
              }`}
            />
            {errors.customerName && (
              <p className="text-[11px] font-medium text-red-600 mt-1">
                ⚠️ {errors.customerName}
              </p>
            )}
          </div>

          <div className="min-w-0">
            <label className="block text-xs font-bold text-[#143d2b] mb-1">
              Số điện thoại <span className="text-[#9a5b28]">*</span>
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => handleFieldChange('phone', e.target.value)}
              placeholder="09xx xxx xxx"
              className={`w-full min-w-0 px-3.5 py-2.5 rounded-xl border bg-white text-sm text-stone-800 placeholder-stone-400 focus:outline-none ${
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

          <div className="min-w-0">
            <label className="block text-xs font-bold text-[#143d2b] mb-1">
              Gói dịch vụ
            </label>
            <select
              value={form.serviceId}
              onChange={(e) => {
                setForm((prev) => ({
                  ...prev,
                  serviceId: e.target.value,
                  weightTierIdx: 0,
                }));
              }}
              className="w-full min-w-0 px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm text-stone-800 focus:outline-none focus:border-[#143d2b]"
            >
              {SERVICES.map((srv) => (
                <option key={srv.id} value={srv.id}>
                  {srv.name} ({srv.duration} • từ {srv.priceFrom})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 min-w-0">
            <div className="min-w-0">
              <label className="block text-xs font-bold text-[#143d2b] mb-1">
                Thú cưng
              </label>
              <select
                value={form.petType}
                onChange={(e) => handleFieldChange('petType', e.target.value)}
                className="w-full min-w-0 px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm text-stone-800 focus:outline-none focus:border-[#143d2b]"
              >
                <option value="Chó">🐶 Chó</option>
                <option value="Mèo">🐱 Mèo</option>
              </select>
            </div>

            <div className="min-w-0">
              <label className="block text-xs font-bold text-[#143d2b] mb-1">
                Cân nặng dự kiến
              </label>
              <select
                value={form.weightTierIdx}
                onChange={(e) => handleFieldChange('weightTierIdx', Number(e.target.value))}
                className="w-full min-w-0 px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm text-stone-800 focus:outline-none focus:border-[#143d2b]"
              >
                {tiers.map((tier, idx) => (
                  <option key={tier.label} value={idx}>
                    {tier.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="bg-white border border-[#e6d5c1] rounded-2xl px-4 py-3 flex items-center justify-between gap-2 min-w-0">
            <span className="text-xs font-semibold text-stone-700 truncate">
              Đơn giá áp dụng ({activeTier.label}):
            </span>
            <span className="text-sm sm:text-base font-extrabold text-[#9a5b28] shrink-0">
              {formatVND(activeTier.price)} / {activeTier.unit}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 min-w-0">
            <div className="min-w-0">
              <label className="block text-xs font-bold text-[#143d2b] mb-1">
                Ngày hẹn <span className="text-[#9a5b28]">*</span>
              </label>
              <input
                type="date"
                min={todayStr}
                value={form.date}
                onChange={(e) => handleFieldChange('date', e.target.value)}
                className={`w-full min-w-0 px-3.5 py-2.5 rounded-xl border bg-white text-sm text-stone-800 focus:outline-none ${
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

            <div className="min-w-0">
              <label className="block text-xs font-bold text-[#143d2b] mb-1">
                Khung giờ
              </label>
              <select
                value={form.timeSlot}
                onChange={(e) => handleFieldChange('timeSlot', e.target.value)}
                className="w-full min-w-0 px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm text-stone-800 focus:outline-none focus:border-[#143d2b]"
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="min-w-0">
            <label className="block text-xs font-bold text-[#143d2b] mb-1">
              Ghi chú cho kỹ thuật viên
            </label>
            <input
              type="text"
              value={form.note}
              onChange={(e) => handleFieldChange('note', e.target.value)}
              placeholder="Ví dụ: Bé nhát nước, cần tắm nhẹ nhàng..."
              className="w-full min-w-0 px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:border-[#143d2b]"
            />
          </div>

          <div className="pt-2 pb-[max(0.25rem,env(safe-area-inset-bottom))] grid grid-cols-2 gap-3 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="py-3 px-4 rounded-2xl bg-white hover:bg-[#f4efe8] text-[#143d2b] border border-[#e6d5c1] text-sm font-bold transition cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="py-3 px-4 rounded-2xl bg-[#143d2b] hover:bg-[#1f543c] text-white text-sm font-bold shadow-xs transition cursor-pointer"
            >
              Xác nhận đặt hẹn
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}