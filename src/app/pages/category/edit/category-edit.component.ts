import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { CategoryRow, CATEGORY_DATA } from '../category-data';

@Component({
    selector: 'app-category-edit',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterModule, InputTextModule, SelectModule, ButtonModule, DatePickerModule],
    templateUrl: './category-edit.component.html',
    styleUrls: ['./category-edit.component.scss']
})
export class CategoryEditComponent implements OnInit {
    category: CategoryRow | undefined;
    
    bannerPreview: string | null = null;
    previewImageOne: string | null = null;
    previewImageTwo: string | null = null;

    form = {
        code: '',
        name: '',
        slug: '',
        systemId: 1,
        order: 0,
        parent: 'none',
        level: 1,
        description: '',
        createdAt: new Date(),
        updatedAt: new Date(),
        status: true
    };
    
    systemOptions = [
        { label: 'SYS1', value: 1 },
        { label: 'SYS2', value: 2 }
    ];

    parentOptions = [{ label: 'Không có', value: 'none' }, ...CATEGORY_DATA.map(c => ({ label: c.name, value: c.code }))];
    levelOptions = Array.from({ length: 5 }, (_, i) => ({ label: `${i + 1}`, value: i + 1 }));
    orderOptions = Array.from({ length: 21 }, (_, i) => ({ label: `${i}`, value: i }));

    constructor(private router: Router, private route: ActivatedRoute) {}

    ngOnInit(): void {
        this.route.paramMap.subscribe(params => {
            const code = params.get('code');
            if (code) {
                this.category = CATEGORY_DATA.find(item => item.code === code);
                if (this.category) {
                    this.populateForm(this.category);
                }
            }
        });
    }

    private populateForm(source: CategoryRow) {
        this.form = {
            code: source.code,
            name: source.name,
            slug: source.name.toLowerCase().trim().replace(/\s+/g, '-'),
            systemId: 1,
            order: source.order,
            parent: source.parentCode ?? 'none',
            level: source.level,
            description: source.description || '',
            createdAt: this.parseDate(source.created),
            updatedAt: new Date(),
            status: source.status === 'Active'
        };

        this.bannerPreview = source.banner || null;
        this.previewImageOne = source.image1 || null;
        this.previewImageTwo = source.image2 || null;
    }

    clearImage(type: 'banner' | 'preview1' | 'preview2') {
        if (type === 'banner') this.bannerPreview = null;
        else if (type === 'preview1') this.previewImageOne = null;
        else if (type === 'preview2') this.previewImageTwo = null;
    }

    handleImageChange(event: Event, type: 'banner' | 'preview1' | 'preview2') {
        const file = (event.target as HTMLInputElement).files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            const result = reader.result as string;
            if (type === 'banner') this.bannerPreview = result;
            else if (type === 'preview1') this.previewImageOne = result;
            else if (type === 'preview2') this.previewImageTwo = result;
        };
        reader.readAsDataURL(file);
    }

    saveCategory() {
    const parent = this.form.parent === 'none' ? null : CATEGORY_DATA.find((item) => item.code === this.form.parent) ?? null;
    
    const updatedCategory: CategoryRow = {
        code: this.form.code, 
        name: this.form.name,
        parentCode: parent ? parent.code : null,
        parent: parent?.name ?? '—',
        level: this.form.level ?? 1,
        order: this.form.order ?? 0,
        status: this.form.status ? 'Active' : 'Inactive', 
        created: this.form.createdAt.toLocaleDateString('en-GB'),
        
        banner: this.bannerPreview || undefined,
        image1: this.previewImageOne || undefined,
        image2: this.previewImageTwo || undefined,
        description: this.form.description 
    };

    const index = CATEGORY_DATA.findIndex(item => item.code === updatedCategory.code);

    if (index !== -1) {
        CATEGORY_DATA[index] = updatedCategory;
        console.log('Đã cập nhật ảnh vào CATEGORY_DATA:', CATEGORY_DATA[index]);
    } else {
        CATEGORY_DATA.push(updatedCategory);
    }

    this.router.navigate(['/category/list']);
    }   

    private parseDate(d: string): Date {
        const p = d.split('/');
        return p.length === 3 ? new Date(+p[2], +p[1] - 1, +p[0]) : new Date();
    }

    private formatDate(date: Date): string {
        const pad = (v: number) => v.toString().padStart(2, '0');
        return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`;
    }

    goBack() { this.router.navigate(['/category/list']); }
    toggleStatus() { this.form.status = !this.form.status; }
    resetForm() { if (this.category) this.populateForm(this.category); }
}