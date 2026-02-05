import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { SelectModule } from 'primeng/select';
import { ButtonModule } from 'primeng/button';
import { DatePickerModule } from 'primeng/datepicker';
import { CategoryRow, CATEGORY_DATA } from '../category-data';

interface ParentOption {
    label: string;
    value: string;
}

@Component({
    selector: 'app-category-create',
    standalone: true,
    imports: [CommonModule, FormsModule, InputTextModule, InputNumberModule, SelectModule, ButtonModule, DatePickerModule],
    templateUrl: './category-create.component.html',
    styleUrls: ['./category-create.component.scss']
})
export class CategoryCreateComponent {
    form = {
        code: '',
        name: '',
        slug: '',
        systemId: null as number | null,
        order: 0 as number,
        parent: 'none' as string,
        level: null as number | null,
        description: '',
        createdAt: new Date(),
        updatedAt: new Date(),
        status: true
    };

    bannerPreview: string | null = null;
    previewImageOne: string | null = null;
    previewImageTwo: string | null = null;

    parentOptions: ParentOption[] = [
        { label: 'Không có', value: 'none' },
        ...CATEGORY_DATA.map((cat) => ({ label: cat.name, value: cat.code }))
    ];

    systemOptions = Array.from({ length: 10 }, (_, index) => ({
        label: `SYS${index + 1}`,
        value: index + 1
    }));

    levelOptions = Array.from({ length: 5 }, (_, index) => ({
        label: `${index + 1}`,
        value: index + 1
    }));

    orderOptions = Array.from({ length: 21 }, (_, index) => ({
        label: `${index}`,
        value: index
    }));

    constructor(private router: Router) {}

    onNameChange(newName: string) {
        this.form.slug = this.generateSlug(newName);
    }

    private generateSlug(str: string): string {
        if (!str) return '';
        let slug = str.toLowerCase();
        slug = slug.replace(/[áàảãạăắằẳẵặâấầẩẫậ]/g, 'a').replace(/[éèẻẽẹêếềểễệ]/g, 'e')
                   .replace(/[iíìỉĩị]/g, 'i').replace(/[óòỏõọôốồổỗộơớờởỡợ]/g, 'o')
                   .replace(/[úùủũụưứừửữự]/g, 'u').replace(/[ýỳỷỹỵ]/g, 'y').replace(/đ/g, 'd');
        slug = slug.replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, '-').trim().replace(/^-+|-+$/g, '');
        return slug;
    }

    goBack() {
        this.router.navigate(['/category/list']);
    }

    toggleStatus() {
        this.form.status = !this.form.status;
    }

    handleImageChange(event: Event, type: 'banner' | 'preview1' | 'preview2') {
        const input = event.target as HTMLInputElement;
        const file = input.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            const result = reader.result as string;
            if (type === 'banner') {
                this.bannerPreview = result;
            } else if (type === 'preview1') {
                this.previewImageOne = result;
            } else if (type === 'preview2') {
                this.previewImageTwo = result;
            }
        };
        reader.readAsDataURL(file);
    }

    clearImage(type: 'banner' | 'preview1' | 'preview2') {
        if (type === 'banner') {
            this.bannerPreview = null;
        } else if (type === 'preview1') {
            this.previewImageOne = null;
        } else if (type === 'preview2') {
            this.previewImageTwo = null;
        }
    }

    saveCategory() {
        const parent = this.form.parent === 'none' ? null : CATEGORY_DATA.find((item) => item.code === this.form.parent) ?? null;
        const newCategory: CategoryRow = {
            code: this.form.code || `CAT${(CATEGORY_DATA.length + 1).toString().padStart(3, '0')}`,
            name: this.form.name || 'Dan mục mới',
            parentCode: parent ? parent.code : null,
            parent: parent?.name ?? '—',
            level: this.form.level ?? 1,
            order: this.form.order ?? 0,
            status: this.form.status ? 'Active' : 'Inactive',
            created: this.form.createdAt.toLocaleDateString('en-GB')
        };
        CATEGORY_DATA.push(newCategory);
        this.router.navigate(['/category/list']);
    }

    resetForm() {
        this.form = {
            code: '', name: '', slug: '', systemId: null, order: 0,
            parent: 'none', level: null, description: '',
            createdAt: new Date(), updatedAt: new Date(), status: true
        };
        this.bannerPreview = null;
        this.previewImageOne = null;
        this.previewImageTwo = null;
    }
}