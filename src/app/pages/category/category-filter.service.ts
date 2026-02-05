import { Injectable } from '@angular/core';
import { Subject } from 'rxjs'; 

@Injectable({ providedIn: 'root' })
export class CategoryFilterService {
    filterChanged = new Subject<void>();

    filters = {
        parent: null as string | null,
        level: null as string | null,
        status: 'all' as 'all' | 'Active' | 'Inactive',
        timeMode: 'all' as 'all' | 'custom',
        startDate: null as Date | null,
        endDate: null as Date | null,
        search: ''
    };

    parentOptions = [
        { label: 'Chọn danh mục cha', value: null },
        { label: 'Thời trang', value: 'Thời trang' },
        { label: 'Đồ thể thao', value: 'Đồ thể thao' },
        { label: 'Phụ kiện', value: 'Phụ kiện' }
    ];

    levelOptions = [
        { label: 'Chọn cấp danh mục', value: null },
        { label: 'Level 1', value: 'Level 1' },
        { label: 'Level 2', value: 'Level 2' },
        { label: 'Level 3', value: 'Level 3' }
    ];

    statusOptions = [
        { label: 'Tất cả', value: 'all' },
        { label: 'Active', value: 'Active' },
        { label: 'Inactive', value: 'Inactive' }
    ];

    resetFilters() {
        this.filters.parent = null;
        this.filters.level = null;
        this.filters.status = 'all';
        this.filters.timeMode = 'all';
        this.filters.startDate = null;
        this.filters.endDate = null;
        this.filters.search = '';
        this.filterChanged.next();
    }

    applyFilters() {
        this.filterChanged.next();
    }
}