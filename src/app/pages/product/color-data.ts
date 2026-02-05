export interface ColorOption {
    id: string;
    label: string;
    hex: string;
}

export const COLOR_DATA: ColorOption[] = [
    { id: 'Den', label: 'Đen', hex: '#000000' },
    { id: 'Trang', label: 'Trắng', hex: '#FFFFFF' },
    { id: 'Do', label: 'Đỏ', hex: '#FF0000' },
    { id: 'Xanh Duong', label: 'Xanh dương', hex: '#0000FF' },
    { id: 'Xanh La', label: 'Xanh lá', hex: '#008000' },
    { id: 'Xam', label: 'Xám', hex: '#808080' },
    { id: 'Vang', label: 'Vàng', hex: '#FFFF00' },
    { id: 'Hong', label: 'Hồng', hex: '#FFC0CB' },
    { id: 'Cam', label: 'Cam', hex: '#FFA500' },
    { id: 'Tim', label: 'Tím', hex: '#800080' }
];