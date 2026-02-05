import { Injectable } from '@angular/core';
import { CATEGORY_DATA } from './category-data';

@Injectable({ providedIn: 'root' })
export class CategoryService {
    deleteCategory(code: string): Promise<void> {
        return new Promise((resolve) => {
            const index = CATEGORY_DATA.findIndex((item) => item.code === code);
            if (index > -1) {
                CATEGORY_DATA.splice(index, 1);
            }
            // simulate async operation
            setTimeout(() => resolve(), 200);
        });
    }
}
