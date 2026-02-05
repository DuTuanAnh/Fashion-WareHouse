export interface BrandData {
    brand_id: number;
    code: string;
    brand_name: string;
    status: 'Active' | 'Inactive';
    created_at: string;
}

export const BRAND_DATA: BrandData[] = [
    { brand_id: 1, code: 'BR001', brand_name: 'POLYS',   status: 'Active', created_at: '2025-01-01' },
    { brand_id: 2, code: 'BR002', brand_name: 'Adidas',  status: 'Active', created_at: '2025-01-01' },
    { brand_id: 3, code: 'BR003', brand_name: 'Nike',    status: 'Active', created_at: '2025-01-01' },
    { brand_id: 4, code: 'BR004', brand_name: 'H&M',     status: 'Active', created_at: '2025-01-01' },
    { brand_id: 5, code: 'BR005', brand_name: 'Zara',    status: 'Active', created_at: '2025-01-01' },
    { brand_id: 6, code: 'BR006', brand_name: 'Vascara', status: 'Active', created_at: '2025-01-01' },
    { brand_id: 7, code: 'BR007', brand_name: 'Uniqlo',  status: 'Active', created_at: '2025-01-01' },
    { brand_id: 8, code: 'BR008', brand_name: 'Hermes',  status: 'Active', created_at: '2025-01-01' }
]