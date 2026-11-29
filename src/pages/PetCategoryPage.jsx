import { PRODUCTS } from '../data/storedata';
import ProductCard from '../components/productcard';

export default function PetCategoryPage({ petType = 'dog', onNavigate, onSelectProduct }) {
  const isDog = petType === 'dog';
  const title = isDog ? 'Đồ dùng & Thức ăn cho Chó' : 'Đồ dùng & Thức ăn cho Mèo';
  const emoji = isDog ? '🐶' : '🐱';
  const subtitle = isDog
    ? 'Pate vị gà, đồ chơi gặm sạch răng, miếng lót vệ sinh 5 lớp cùng các phụ kiện chăm sóc.'
    : 'Cát đậu nành Tofu, cát đất sét, hạt Catsrang, pate cá thu, súp thưởng Ciao & khay vệ sinh.';

  const categoryProducts = PRODUCTS.filter(
    (p) => p.category === petType || p.category === 'both'
  );

  return (
    <main className="w-full bg-white flex-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="text-xs text-stone-500 mb-3">
          <button
            onClick={() => onNavigate('home')}
            className="hover:text-[#143d2b] cursor-pointer"
          >
            Trang chủ
          </button>{' '}
          /{' '}
          <button
            onClick={() => onNavigate('shop')}
            className="hover:text-[#143d2b] cursor-pointer"
          >
            Sản phẩm
          </button>{' '}
          / <span className="text-[#143d2b] font-semibold">{title}</span>
        </div>

        <div className="bg-[#faf8f5] border border-stone-200/80 rounded-3xl p-6 sm:p-8 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <span className="w-14 h-14 rounded-2xl bg-[#f4efe8] flex items-center justify-center text-3xl shrink-0">
              {emoji}
            </span>
            <div>
              <span className="inline-block bg-[#f4efe8] text-[#9a5b28] text-xs font-bold px-3 py-0.5 rounded-full mb-1.5">
                Danh mục chuyên biệt
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#143d2b]">
                {title}
              </h1>
              <p className="text-sm text-stone-600 mt-1">{subtitle}</p>
            </div>
          </div>

          <button
            onClick={() => onNavigate('shop')}
            className="self-start sm:self-auto px-5 py-2.5 rounded-full bg-[#143d2b] hover:bg-[#1f543c] text-white text-xs sm:text-sm font-bold cursor-pointer"
          >
            Xem tất cả sản phẩm →
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {categoryProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      </div>
    </main>
  );
}