export interface SizeOption {
    id: string;
    label: string;
    group: 'clothing' | 'shoes' | 'accessories' | 'other';
}

export const SIZE_DATA: SizeOption[] = [
    // Nhóm quần áo
    { id: 'S', label: 'S', group: 'clothing' },
    { id: 'M', label: 'M', group: 'clothing' },
    { id: 'L', label: 'L', group: 'clothing' },
    { id: 'XL', label: 'XL', group: 'clothing' },
    { id: 'XXL', label: 'XXL', group: 'clothing' },
    
    // Nhóm giày dép
    { id: '38', label: '38', group: 'shoes' },
    { id: '39', label: '39', group: 'shoes' },
    { id: '40', label: '40', group: 'shoes' },
    { id: '41', label: '41', group: 'shoes' },

    // Nhóm phụ kiện (ví dụ dây chuyền, túi)
    { id: 'onesize', label: 'One Size', group: 'accessories' },
    { id: '36cm', label: '36cm', group: 'accessories' },
    { id: '50x50', label: '50 x 50 cm', group: 'accessories' }
];