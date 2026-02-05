export interface CategoryRow {
    code: string;
    name: string;
    parentCode: string | null;
    parent: string;
    level: number;
    order: number;
    status: 'Active' | 'Inactive';
    created: string;
    banner?: string;
    image1?: string ;
    image2?: string;
    description?: string;
}

export const CATEGORY_DATA: CategoryRow[] = [
    { 
        code: 'CAT001', name: 'Thời trang', parentCode: null, parent: '—', level: 1, order: 1, status: 'Active', created: '01/01/2025',
        banner: 'assets/images/banner.png', 
        image1: 'assets/images/my-logo.png',
        description: 'Danh mục thời trang tổng hợp cho năm 2025.' 
    },
    { 
        code: 'CAT002', name: 'Áo Nam', parentCode: 'CAT001', parent: 'Thời trang', level: 2, order: 1, status: 'Active', created: '01/01/2025',
        banner: 'assets/images/banners/Banner01.png', 
        image1: 'assets/images/Anh1.png', 
        image2: 'assets/images/Anh2.png',
        description: 'Các mẫu áo nam thời thượng.'
    },
    { 
        code: 'CAT003', name: 'Quần nam', parentCode: 'CAT001', parent: 'Thời trang', level: 2, order: 2, status: 'Active', created: '01/01/2025',
        banner: 'assets/images/banners/Banner01.png', 
        image1: 'assets/images/Anh1.png', 
        image2: 'assets/images/Anh2.png',
        description: 'Chuyên cung cấp các mẫu quần tây-jeans nam cao cấp.'
    },
    { 
        code: 'CAT004', name: 'Đầm nữ', parentCode: 'CAT001', parent: 'Thời trang', level: 2, order: 3, status: 'Inactive', created: '01/01/2025',
        banner: 'assets/images/banner.png',
        image1: 'assets/images/Anh2.png',
        description: 'Sưu tập đầm nữ dự tiệc và dạo phố.'
    },
    { 
        code: 'CAT005', name: 'Đồ thể thao', parentCode: 'CAT001', parent: 'Thời trang', level: 2, order: 4, status: 'Active', created: '01/01/2025',
        banner: 'assets/images/banners/Banner01.png',
        image1: 'assets/images/Anh1.png',
        description: 'Đồ thể thao chất liệu co giãn 4 chiều.'
    },
    { 
        code: 'CAT006', name: 'Phụ kiện', parentCode: 'CAT001', parent: 'Thời trang', level: 2, order: 5, status: 'Active', created: '01/01/2025',
        banner: 'assets/images/banner.png',
        image1: 'assets/images/my-logo.png',
        description: 'Phụ kiện đi kèm như thắt lưng, ví da.'
    },
    { 
        code: 'CAT007', name: 'Trang sức', parentCode: 'CAT006', parent: 'Phụ kiện', level: 3, order: 6, status: 'Inactive', created: '01/01/2025',
        banner: 'assets/images/banners/Banner01.png',
        image1: 'assets/images/Anh1.png',
        description: 'Trang sức bạc và đá quý cao cấp.'
    },
    { 
        code: 'CAT008', name: 'Túi xách', parentCode: 'CAT006', parent: 'Phụ kiện', level: 3, order: 7, status: 'Active', created: '01/01/2025',
        banner: 'assets/images/banner.png',
        image1: 'assets/images/Anh2.png',
        description: 'Các mẫu túi xách da thời trang.'
    },
    { 
        code: 'CAT009', name: 'Giày dép', parentCode: 'CAT006', parent: 'Phụ kiện', level: 3, order: 8, status: 'Inactive', created: '01/01/2025',
        banner: 'assets/images/banners/Banner01.png',
        image1: 'assets/images/Anh1.png',
        description: 'Giày sneaker và giày tây nam nữ.'
    },
    { 
        code: 'CAT010', name: 'Đồ mặc ngoài', parentCode: 'CAT001', parent: 'Thời trang', level: 2, order: 9, status: 'Active', created: '01/01/2025',
        banner: 'assets/images/banner.png',
        image1: 'assets/images/Anh2.png',
        description: 'Áo khoác và đồ giữ nhiệt.'
    }
];