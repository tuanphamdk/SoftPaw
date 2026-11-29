import { useState, useEffect } from 'react';
import { formatVND, resolveAssetUrl } from '../data/storedata';

export default function VariantModal({ product, onClose, onAddToCart }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setSelectedIdx(0);
    setImgError(false);
  }, [product]);

  if (!product) return null;

  const currentVariant = product.variants[selectedIdx] || product.variants[0];
  const imageSrc = resolveAssetUrl(product.image);
  const showRealImage = Boolean(imageSrc) && !imgError;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${product.color} flex items-center justify-center overflow-hidden shrink-0`}
            >
              {showRealImage ? (
                <img
                  src={imageSrc}
                  alt={product.name}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-3xl">{product.emoji}</span>
              )}
            </span>
            <div className="min-w-0">
              <div className="text-[11px] font-bold text-[#9a5b28] uppercase">
                {product.brand}
              </div>
              <h3 className="font-bold text-sm sm:text-base text-stone-800 leading-snug">
                {product.name}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-stone-400 hover:text-stone-700 text-lg leading-none cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="mb-4">
          <div className="text-xs font-semibold text-stone-600 mb-2">
            Chọn quy cách / phân loại:
          </div>
          <div className="flex flex-wrap gap-2">
            {product.variants.map((v, idx) => (
              <button
                key={v.label}
                onClick={() => setSelectedIdx(idx)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  idx === selectedIdx
                    ? 'bg-[#143d2b] text-white border-[#143d2b]'
                    : 'bg-white text-stone-700 border-stone-300 hover:border-[#143d2b]'
                }`}
              >
                {v.label} — {formatVND(v.price)}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-stone-100">
          <div>
            <div className="text-xs text-stone-500">Đơn giá</div>
            <div className="text-lg font-extrabold text-[#143d2b]">
              {formatVND(currentVariant.price)}
            </div>
          </div>
          <button
            onClick={() => {
              onAddToCart(product, currentVariant);
              onClose();
            }}
            className="px-5 py-2.5 rounded-xl bg-[#143d2b] hover:bg-[#1f543c] text-white text-sm font-bold cursor-pointer"
          >
            Thêm vào giỏ
          </button>
        </div>
      </div>
    </div>
  );
}