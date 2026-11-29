export function formatVND(amount) {
  return Number(amount || 0).toLocaleString('vi-VN') + '₫';
}

export function resolveAssetUrl(path) {
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;
  const cleanPath = path.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${cleanPath}`;
}

export const PRODUCT_CATEGORIES = [
  { id: 'all', label: 'Tất cả sản phẩm', emoji: '🛍️' },
  { id: 'food', label: 'Thức ăn & Dinh dưỡng', emoji: '🍖' },
  { id: 'supplies', label: 'Đồ dùng & Vệ sinh', emoji: '🧸' },
];

export const SELLING_CATEGORIES = [
  {
    emoji: '🍖',
    title: 'Thức ăn & Dinh dưỡng',
    desc: 'Hạt khô Catsrang, pate vị gà, pate cá thu, pate dinh dưỡng và súp thưởng Ciao.',
    targetPage: 'shop',
    targetCategory: 'food',
  },
  {
    emoji: '🧸',
    title: 'Đồ dùng & Vệ sinh',
    desc: 'Cát đậu nành Tofu, cát đất sét, nệm nằm, khay vệ sinh, lược chải lông, sữa tắm khô & miếng lót.',
    targetPage: 'shop',
    targetCategory: 'supplies',
  },
  {
    emoji: '🛁',
    title: 'Gói tắm vệ sinh tiêu chuẩn',
    desc: '45–60 phút/lượt: tắm gội sạch sâu, sấy khô tơi lông, vệ sinh tai và cắt mài móng.',
    targetPage: 'service-standard',
  },
  {
    emoji: '🌿',
    title: 'Gói Spa thư giãn nhẹ',
    desc: '60–75 phút/lượt: tắm thảo dược trị nấm, massage, ủ xả dưỡng mượt & sấy khóa ẩm.',
    targetPage: 'service-spa',
  },
];

export const SERVICES = [
  {
    id: 'standard',
    emoji: '🛁',
    highlight: 'Vệ sinh cơ bản',
    name: 'Gói tắm vệ sinh tiêu chuẩn',
    duration: '45–60 phút/lượt',
    priceFrom: '190.000₫',
    subtitle:
      'Tắm gội sạch sâu, sấy khô tơi lông, vệ sinh tai và cắt mài móng gọn gàng.',
    pricingTiers: [
      { label: 'Thú cưng < 5kg', unit: 'Lượt', price: 190000 },
      { label: 'Thú cưng ≥ 5kg', unit: 'Lượt', price: 240000 },
    ],
    steps: [
      'Kiểm tra tình trạng da, lông và tai trước khi tắm',
      'Tắm gội sạch sâu loại bỏ bụi bẩn và mùi hôi trên lông',
      'Sấy khô tơi lông kết hợp chải gỡ rối nhẹ nhàng',
      'Vệ sinh tai sạch sẽ và cắt mài móng gọn gàng an toàn',
    ],
  },
  {
    id: 'spa',
    emoji: '🌿',
    highlight: 'Chăm sóc chuyên sâu',
    name: 'Gói Spa thư giãn nhẹ',
    duration: '60–75 phút/lượt',
    priceFrom: '230.000₫',
    subtitle:
      'Tắm thảo dược dịu nhẹ trị nấm, massage thư giãn, ủ xả dưỡng mượt kết hợp quy trình sấy ấm tạo phồng và sấy gió mát khóa ẩm giúp lông bồng bềnh, lưu hương bền lâu.',
    pricingTiers: [
      { label: 'Thú cưng < 5kg', unit: 'Lượt', price: 230000 },
      { label: 'Thú cưng ≥ 5kg', unit: 'Lượt', price: 270000 },
    ],
    steps: [
      'Tắm thảo dược dịu nhẹ hỗ trợ làm sạch da và ngừa nấm',
      'Massage thư giãn toàn thân giúp thú cưng thoải mái, giảm căng thẳng',
      'Ủ xả dưỡng mượt phục hồi độ mềm mại cho sợi lông',
      'Sấy ấm tạo phồng kết hợp sấy gió mát khóa ẩm giúp lông bồng bềnh, lưu hương bền lâu',
    ],
  },
];

export const PRODUCTS = [
  {
    id: 'p3',
    category: 'supplies',
    featured: true,
    name: 'Cát đậu nành Tofu',
    brand: 'Cát vệ sinh',
    unit: 'Túi',
    discount: 0,
    emoji: '🌱',
    image: 'Images/daunanh.jpg',
    color: 'from-emerald-50 to-teal-100',
    description:
      'Túi 2.5kg. Vón cục nhanh, khử mùi tốt, ít bụi và tan trong nước nên xả thẳng bồn cầu tiện lợi.',
    variants: [{ label: 'Túi 2.5 kg', price: 150000 }],
  },
  {
    id: 'p4',
    category: 'supplies',
    featured: false,
    name: 'Cát đất sét vón cục khử mùi',
    brand: 'Bentonite',
    unit: 'Túi',
    discount: 0,
    emoji: '🪨',
    image: 'Images/datsetvoncuc.jpg',
    color: 'from-stone-100 to-amber-100',
    description:
      'Túi 5kg. Hạt bentonite tự nhiên thấm hút tức thì, khóa mùi hiệu quả và tiết kiệm chi phí.',
    variants: [{ label: 'Túi 5 kg', price: 110000 }],
  },
  {
    id: 'p5',
    category: 'food',
    featured: true,
    name: 'Hạt khô Catsrang',
    brand: 'CATSRANG',
    unit: 'Túi',
    discount: 0,
    emoji: '🐱',
    image: 'Images/hatkho.jpg',
    color: 'from-amber-50 to-orange-100',
    description:
      'Túi 1.5kg. Dinh dưỡng cân bằng giúp dễ tiêu hóa, giảm mùi phân và hỗ trợ lông bóng mượt.',
    variants: [{ label: 'Túi 1.5 kg', price: 220000 }],
  },
  {
    id: 'p6',
    category: 'food',
    featured: true,
    name: 'Pate chó vị gà',
    brand: 'Pate Cún',
    unit: 'Lon',
    discount: 0,
    emoji: '🍗',
    image: 'Images/patechoviga.jpg',
    color: 'from-orange-50 to-amber-100',
    description:
      'Lon 400g. Thịt gà xay nhuyễn đậm vị, giàu đạm và độ ẩm, kích thích cún ăn ngon miệng.',
    variants: [{ label: 'Lon 400g', price: 55000 }],
  },
  {
    id: 'p7',
    category: 'food',
    featured: false,
    name: 'Pate mèo vị cá thu',
    brand: 'Pate Mèo',
    unit: 'Lon',
    discount: 0,
    emoji: '🐟',
    image: 'Images/patemeovicathu.jpg',
    color: 'from-sky-50 to-cyan-100',
    description:
      'Lon 400g. Cá thu giàu Omega-3 và Taurine, bổ sung nước và hỗ trợ sáng mắt, khỏe tim cho mèo.',
    variants: [{ label: 'Lon 400g', price: 50000 }],
  },
  {
    id: 'p8',
    category: 'food',
    featured: false,
    name: 'Pate dinh dưỡng',
    brand: 'Dinh dưỡng',
    unit: 'Túi',
    discount: 0,
    emoji: '🥫',
    image: 'Images/patedinhduong.jpg',
    color: 'from-rose-50 to-amber-100',
    description:
      'Kết cấu mềm mịn giàu vitamin thiết yếu, dễ hấp thu và giúp tăng cường đề kháng.',
    variants: [{ label: 'Túi (70g)', price: 55000 }],
  },
  {
    id: 'p9',
    category: 'food',
    featured: true,
    name: 'Súp thưởng Ciao',
    brand: 'CIAO',
    unit: 'Gói',
    discount: 0,
    emoji: '🍤',
    image: 'Images/supthuong.jpg',
    color: 'from-pink-50 to-rose-100',
    description:
      'Gói 4 thanh (4 × 14g). Sốt kem Nhật Bản thơm ngậy, bổ sung nước và dưỡng chất, tiện dùng khi huấn luyện hoặc trộn hạt.',
    variants: [{ label: 'Gói 4 thanh (4 × 14g)', price: 52000 }],
  },
  {
    id: 'p10',
    category: 'food',
    featured: false,
    name: 'Súp thưởng cá ngừ',
    brand: 'Snack Mèo',
    unit: 'Gói',
    discount: 0,
    emoji: '🐠',
    image: 'Images/supthuongcangu.jpg',
    color: 'from-cyan-50 to-teal-100',
    description:
      'Gói 4 thanh (4 × 15g). Súp cá ngừ nguyên chất ít béo, giàu đạm tự nhiên, dễ tiêu hóa cho mèo.',
    variants: [{ label: 'Gói 4 thanh (4 × 15g)', price: 48000 }],
  },
  {
    id: 'p11',
    category: 'supplies',
    featured: true,
    name: 'Nệm nằm êm cho chó/mèo',
    brand: 'Phụ kiện ngủ',
    unit: 'Chiếc',
    discount: 0,
    emoji: '🛏️',
    image: 'Images/nem.jpg',
    color: 'from-amber-100 to-stone-100',
    description:
      '1 Chiếc (Size M/L). Vải mềm thoáng khí, ruột bông đàn hồi chống xẹp lún, mang lại giấc ngủ êm ái.',
    variants: [{ label: 'Chiếc (Size M/L)', price: 250000 }],
  },
  {
    id: 'p12',
    category: 'supplies',
    featured: false,
    name: 'Khay vệ sinh mèo thành cao',
    brand: 'Nhựa PP',
    unit: 'Chiếc',
    discount: 0,
    emoji: '🚽',
    image: 'Images/chuongcho.jpg',
    color: 'from-teal-50 to-emerald-100',
    description:
      '1 Chiếc (kèm xẻng xúc). Nhựa PP bền đẹp, thiết kế thành cao chống văng cát ra sàn và dễ cọ rửa.',
    variants: [{ label: 'Chiếc (kèm xẻng xúc)', price: 180000 }],
  },
  {
    id: 'p13',
    category: 'supplies',
    featured: true,
    name: 'Lược chải lông rụng chuyên dụng',
    brand: 'Grooming',
    unit: 'Chiếc',
    discount: 0,
    emoji: '🪮',
    image: 'Images/luocchai.jpg',
    color: 'from-emerald-50 to-lime-100',
    description:
      '1 Chiếc (Nhựa ABS & thép chống gỉ, đầu răng bọc silicon). Lược cải tiến với đầu răng bo tròn êm ái massage da bé, cùng nút bấm một chạm đẩy lông thừa cực nhanh và dễ dàng vệ sinh.',
    variants: [{ label: '1 Chiếc', price: 90000 }],
  },
  {
    id: 'p14',
    category: 'supplies',
    featured: false,
    name: 'Con lăn lấy lông quần áo',
    brand: 'Vệ sinh nhà',
    unit: 'Chiếc',
    discount: 0,
    emoji: '🧻',
    image: 'Images/conlan.jpg',
    color: 'from-stone-100 to-orange-50',
    description:
      '1 Chiếc (lõi 60 lớp dính). Keo dính siêu bám giúp làm sạch nhanh lông thú cưng trên quần áo, sofa và chăn ga.',
    variants: [{ label: '1 Chiếc (lõi 60 lớp)', price: 45000 }],
  },
  {
    id: 'p15',
    category: 'supplies',
    featured: true,
    name: 'Sữa tắm khô khử mùi',
    brand: 'Chăm sóc lông',
    unit: 'Chai',
    discount: 0,
    emoji: '🧴',
    image: 'Images/suatamkho.jpg',
    color: 'from-lime-50 to-emerald-100',
    description:
      'Chai 200ml. Làm sạch và khử mùi tức thì không cần dùng nước, an toàn khi trời lạnh hoặc bé đang ốm.',
    variants: [{ label: 'Chai 200ml', price: 145000 }],
  },
  {
    id: 'p16',
    category: 'supplies',
    featured: true,
    name: 'Đồ chơi gặm sạch răng',
    brand: 'Đồ chơi Cún',
    unit: 'Chiếc',
    discount: 0,
    emoji: '🦴',
    image: 'Images/dochoigamsachrang.jpg',
    color: 'from-yellow-50 to-amber-100',
    description:
      '1 Chiếc. Gai mềm đàn hồi giúp làm sạch mảng bám, massage nướu và giảm thói quen cắn phá đồ.',
    variants: [{ label: '1 Chiếc', price: 75000 }],
  },
  {
    id: 'p17',
    category: 'supplies',
    featured: false,
    name: 'Miếng lót vệ sinh chó',
    brand: 'Thấm hút 5 lớp',
    unit: 'Túi',
    discount: 0,
    emoji: '🟩',
    image: 'Images/mienglotvesinhcho.jpg',
    color: 'from-teal-50 to-green-100',
    description:
      'Túi 50 miếng (45 × 60cm). Cấu tạo 5 lớp siêu thấm hút, chống tràn và khóa mùi hôi, giữ sàn nhà luôn khô thoáng.',
    variants: [{ label: 'Túi 50 miếng (45 × 60cm)', price: 90000 }],
  },
];