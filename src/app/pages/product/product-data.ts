export const DEFAULT_BANNER = 'assets/images/banners/Banner01.png';
export const DEFAULT_VIDEO_THUMB = 'assets/images/products/video-thumb.png';
export const DEFAULT_VIDEO_URL = 'assets/videos/products/product-teaser.mp4';

const DEFAULT_PRODUCT_METADATA = {
    originCountry: 'Việt Nam',
    featureTag: 'Hot',
    returnDays: 7,
    warrantyDays: 0,
    returnPolicy: 'Chỉ đổi nếu còn nguyên tag và chưa qua sử dụng.',
    displayOrder: 1,
    averageRating: 4.5,
    reviewCount: 120,
    updatedAt: '2025-01-15'
};

export interface ProductRow {
    id: string;
    sku: string;
    name: string;
    category: string;
    price: number;
    stock: number;
    sold: number;
    status: 'Active' | 'Inactive';
    created: string;
    color: string;
    size: string;
    brand: string;
    manufacture: string;
    image: string;
    bannerImage?: string;
    additionalImages?: string[];
    videoThumbnail?: string;
    videoUrl?: string;
    description?: string;
    isDeleted?: boolean;
    originCountry?: string;
    featureTag?: string;
    returnDays?: number;
    warrantyDays?: number;
    returnPolicy?: string;
    displayOrder?: number;
    averageRating?: number;
    reviewCount?: number;
    updatedAt?: string;
}

export const PRODUCT_DATA: ProductRow[] = [
    {
        ...DEFAULT_PRODUCT_METADATA,
        id: 'PROD-001',
        sku: 'TS-NAM-COT',
        name: 'Áo thun nam cotton',
        category: 'Thời trang',
        price: 189000,
        stock: 120,
        sold: 520,
        status: 'Active',
        created: '2025-01-01',
        color: 'Đen',
        size: 'M',
        brand: 'POLYS',
        manufacture: 'Việt Nam',
        image: 'assets/images/products/Aoden.png',
        bannerImage: DEFAULT_BANNER,
        additionalImages: [
            'assets/images/products/ASothunTT.png',
            'assets/images/products/Aotrang.png'
        ],
        videoThumbnail: DEFAULT_VIDEO_THUMB,
        videoUrl: DEFAULT_VIDEO_URL,
        description: 'Áo thun cotton siêu thấm hút, phù hợp hoạt động hằng ngày.'
    },
    {
        ...DEFAULT_PRODUCT_METADATA,
        id: 'PROD-002',
        sku: 'TS-TRANG-M',
        name: 'Áo thun Trắng',
        category: 'Thời trang',
        price: 189000,
        stock: 40,
        sold: 210,
        status: 'Active',
        created: '2025-01-01',
        color: 'Trắng',
        size: 'XL',
        brand: 'Adidas',
        manufacture: 'Việt Nam',
        image: 'assets/images/products/Aotrang.png',
        bannerImage: DEFAULT_BANNER,
        additionalImages: [
            'assets/images/products/Aoden.png',
            'assets/images/products/AoPhao.png'
        ],
        videoThumbnail: DEFAULT_VIDEO_THUMB,
        videoUrl: DEFAULT_VIDEO_URL,
        description: 'Phom dáng ôm nhẹ cùng chất liệu mềm mại cho lớp nền sạch.'
    },
    {
        ...DEFAULT_PRODUCT_METADATA,
        id: 'PROD-003',
        sku: 'QJ-NAM-01',
        name: 'Quần jean',
        category: 'Quần jean',
        price: 189000,
        stock: 35,
        sold: 180,
        status: 'Active',
        created: '2025-01-01',
        color: 'Xanh Navy',
        size: '38',
        brand: 'Polys',
        manufacture: 'Mỹ',
        image: 'assets/images/products/Quanjean.png',
        bannerImage: DEFAULT_BANNER,
        additionalImages: [
            'assets/images/products/GiayNam.png',
            'assets/images/products/TuiChuH.png'
        ],
        videoThumbnail: DEFAULT_VIDEO_THUMB,
        videoUrl: DEFAULT_VIDEO_URL,
        description: 'Quần jean rách nhẹ, dễ phối đồ cùng sneaker.'
    },
    {
        ...DEFAULT_PRODUCT_METADATA,
        id: 'PROD-004',
        sku: 'DL-NU-01',
        name: 'Đầm lụa',
        category: 'Đầm',
        price: 189000,
        stock: 30,
        sold: 260,
        status: 'Active',
        created: '2025-01-01',
        color: 'Hồng',
        size: 'L',
        brand: 'H&M',
        manufacture: 'Ý',
        image: 'assets/images/products/Damlua.png',
        bannerImage: DEFAULT_BANNER,
        additionalImages: [
            'assets/images/products/KhanVuong.png',
            'assets/images/products/DayChuyen.png'
        ],
        videoThumbnail: DEFAULT_VIDEO_THUMB,
        videoUrl: DEFAULT_VIDEO_URL,
        description: 'Đầm lụa sáng bóng, điểm nhấn là phần cổ thuyền.'
    },
    {
        ...DEFAULT_PRODUCT_METADATA,
        id: 'PROD-005',
        sku: 'ATT-SPORT',
        name: 'Áo thun thể thao',
        category: 'Đồ thể thao',
        price: 189000,
        stock: 25,
        sold: 190,
        status: 'Active',
        created: '2025-01-01',
        color: 'Xám',
        size: 'L',
        brand: 'Nike',
        manufacture: 'Đức',
        image: 'assets/images/products/ASothunTT.png',
        bannerImage: DEFAULT_BANNER,
        additionalImages: [
            'assets/images/products/AoPhao.png',
            'assets/images/products/Aoden.png'
        ],
        videoThumbnail: DEFAULT_VIDEO_THUMB,
        videoUrl: DEFAULT_VIDEO_URL,
        description: 'Chất vải thoáng khí, đường may chắc chắn cho vận động mạnh.'
    },
    {
        ...DEFAULT_PRODUCT_METADATA,
        id: 'PROD-006',
        sku: 'DC-TR-SUC',
        name: 'Dây chuyền đá',
        category: 'Trang sức',
        price: 249000,
        stock: 80,
        sold: 430,
        status: 'Active',
        created: '2025-01-01',
        color: 'Đỏ',
        size: '36cm',
        brand: 'Vascara',
        manufacture: 'Việt Nam',
        image: 'assets/images/products/DayChuyen.png',
        bannerImage: DEFAULT_BANNER,
        additionalImages: [
            'assets/images/products/KhanVuong.png',
            'assets/images/products/GiayNam.png'
        ],
        videoThumbnail: DEFAULT_VIDEO_THUMB,
        videoUrl: DEFAULT_VIDEO_URL,
        description: 'Mặt đá zircon sáng, phù hợp outfit tối.'
    },
    {
        ...DEFAULT_PRODUCT_METADATA,
        id: 'PROD-007',
        sku: 'KV-PK-01',
        name: 'Khăn vuông bandana',
        category: 'Phụ kiện',
        price: 249000,
        stock: 40,
        sold: 210,
        status: 'Active',
        created: '2025-01-01',
        color: 'Cam',
        size: '50 x 50 cm',
        brand: 'Uniqlo',
        manufacture: 'Nhật Bản',
        image: 'assets/images/products/KhanVuong.png',
        bannerImage: DEFAULT_BANNER,
        additionalImages: [
            'assets/images/products/Quanjean.png',
            'assets/images/products/TuiChuH.png'
        ],
        videoThumbnail: DEFAULT_VIDEO_THUMB,
        videoUrl: DEFAULT_VIDEO_URL,
        description: 'Khăn vuông cotton, họa tiết boho phong cách.'
    },
    {
        ...DEFAULT_PRODUCT_METADATA,
        id: 'PROD-008',
        sku: 'TX-CHU-H',
        name: 'Túi chữ H',
        category: 'Phụ kiện',
        price: 249000,
        stock: 40,
        sold: 180,
        status: 'Active',
        created: '2025-01-01',
        color: 'Cam',
        size: '25 cm',
        brand: 'Zara',
        manufacture: 'Pháp',
        image: 'assets/images/products/TuiChuH.png',
        bannerImage: DEFAULT_BANNER,
        additionalImages: [
            'assets/images/products/KhanVuong.png',
            'assets/images/products/GiayNam.png'
        ],
        videoThumbnail: DEFAULT_VIDEO_THUMB,
        videoUrl: DEFAULT_VIDEO_URL,
        description: 'Túi chữ H dáng tote, chi tiết kim loại sáng bóng.'
    },
    {
        ...DEFAULT_PRODUCT_METADATA,
        id: 'PROD-009',
        sku: 'G-NAM-DB',
        name: 'Giày nam da bóng',
        category: 'Giày dép',
        price: 159000,
        stock: 70,
        sold: 390,
        status: 'Active',
        created: '2025-01-01',
        color: 'Đen',
        size: '36',
        brand: 'Hermes',
        manufacture: 'Ý',
        image: 'assets/images/products/GiayNam.png',
        bannerImage: DEFAULT_BANNER,
        additionalImages: [
            'assets/images/products/Quanjean.png',
            'assets/images/products/DayChuyen.png'
        ],
        videoThumbnail: DEFAULT_VIDEO_THUMB,
        videoUrl: DEFAULT_VIDEO_URL,
        description: 'Da bóng nâu sang trọng, đế cao su êm.'
    },
    {
        ...DEFAULT_PRODUCT_METADATA,
        id: 'PROD-010',
        sku: 'AP-NGOAI',
        name: 'Áo Phao khoác ngoài',
        category: 'Áo khoác',
        price: 159000,
        stock: 30,
        sold: 160,
        status: 'Active',
        created: '2025-01-01',
        color: 'Nâu đất',
        size: 'XXL',
        brand: 'H&M',
        manufacture: 'Trung Quốc',
        image: 'assets/images/products/AoPhao.png',
        bannerImage: DEFAULT_BANNER,
        additionalImages: [
            'assets/images/products/ASothunTT.png',
            'assets/images/products/Aoden.png'
        ],
        videoThumbnail: DEFAULT_VIDEO_THUMB,
        videoUrl: DEFAULT_VIDEO_URL,
        description: 'Áo phao lót bông giữ nhiệt, mũ có thể tháo rời.'
    }
];
