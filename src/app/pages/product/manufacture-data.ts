export interface ManufactureData {
    id: string;
    name: string;
    country: string;
    status: 'Active' | 'Inactive';
    createdAt: string;
}

export const MANUFACTURE_DATA: ManufactureData[] = [
    { id: '1', name: 'Việt Nam', country: 'Việt Nam', status: 'Active', createdAt: '2025-01-01' },
    { id: '2', name: 'Mỹ', country: 'Mỹ',status: 'Active', createdAt: '2025-01-01' },
    { id: '3', name: 'Anh', country: 'Anh',status: 'Active', createdAt: '2025-01-01' },
    { id: '4', name: 'Ý', country: 'Ý',status: 'Active', createdAt: '2025-01-01' },
    { id: '5', name: 'Đức', country: 'Đức',status: 'Active', createdAt: '2025-01-01' },
    { id: '6', name: 'Trung Quốc', country: 'Trung Quốc', status: 'Active', createdAt: '2025-01-01' },
    { id: '7', name: 'Nhật Bản', country: 'Nhật Bản',   status: 'Active', createdAt: '2025-01-01' },
    { id: '8', name: 'Pháp', country: 'Pháp',status: 'Active', createdAt: '2025-01-01' }
];