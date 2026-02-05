import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ProductRow, PRODUCT_DATA, DEFAULT_VIDEO_THUMB, DEFAULT_VIDEO_URL } from '../product-data';
import { BRAND_DATA } from '../brand-data';
import { MANUFACTURE_DATA } from '../manufacture-data';

type ProductForm = {
    sku: string;
    name: string;
    category: string | null;
    price: number | null;
    stock: number | null;
    sold: number | null;
    brand: string | null;
    manufactureCountry: string;
    color: string;
    size: string;
    status: 'Active' | 'Inactive';
    created: Date | null;
    description: string;
    image: string;
    featureTag: string;
    returnDays: number;
    warrantyDays: number;
    returnPolicy: string;
    displayOrder: number;
    averageRating: number;
    reviewCount: number;
    isDeleted: boolean;
    systemId: string;
    updated: Date | null;
    discountInput: number | null;
};

@Component({
    selector: 'app-product-edit',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        RouterModule,
        ButtonModule,
        InputTextModule,
        SelectModule,
        DatePickerModule,
        ToastModule
    ],
    providers: [MessageService],
    templateUrl: './product-edit.component.html',
    styleUrls: ['./product-edit.component.scss']
})
export class ProductEditComponent implements OnInit {
    form: ProductForm = this.createEmptyForm();
    imagePreview: string | null = null;
    loaded = false;
    currentProduct?: ProductRow;

    constructor(
        private router: Router,
        private route: ActivatedRoute,
        private messageService: MessageService
    ) {}

    ngOnInit(): void {
        const id = this.route.snapshot.paramMap.get('id');
        if (!id) {
            this.router.navigate(['/product']);
            return;
        }

        this.currentProduct = PRODUCT_DATA.find((item) => item.id === id);
        if (!this.currentProduct) {
            this.router.navigate(['/product']);
            return;
        }

        this.populateForm(this.currentProduct);
        this.loaded = true;
    }

    get categoryOptions() {
        return Array.from(new Set(PRODUCT_DATA.map((product) => product.category))).map((category) => ({
            label: category,
            value: category
        }));
    }

    get brandOptions() {
        return Array.from(new Set(PRODUCT_DATA.map((product) => product.brand))).map((brand) => ({
            label: brand,
            value: brand
        }));
    }

    get manufactureOptions() {
        return MANUFACTURE_DATA
            .filter(m => m.status === 'Active')
            .map(m => ({
                label: m.name,
                value: m.id
            }));
    }

    get featureTagOptions() {
        return [
            { label: 'Hot', value: 'Hot' },
            { label: 'New Arrival', value: 'New Arrival' },
            { label: 'Sale', value: 'Sale' }
        ];
    }

    get colorOptions() {
        return this.buildOptions(PRODUCT_DATA.map((product) => product.color), this.form.color);
    }

    get sizeOptions() {
        return this.buildOptions(PRODUCT_DATA.map((product) => product.size), this.form.size);
    }

    goBack() {
        this.router.navigate(['/product']);
    }

    toggleStatus() {
        this.form.status = this.form.status === 'Active' ? 'Inactive' : 'Active';
    }

    handleImageChange(event: Event) {
        const input = event.target as HTMLInputElement;
        const file = input.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            this.imagePreview = reader.result as string;
            this.form.image = this.imagePreview;
        };
        reader.readAsDataURL(file);
    }

    saveProduct() {
        if (!this.currentProduct) return;

        this.currentProduct.sku = this.form.sku;
        this.currentProduct.name = this.form.name;
        this.currentProduct.category = this.form.category || '';
        this.currentProduct.price = this.form.price ?? 0;
        this.currentProduct.stock = this.form.stock ?? 0;
        this.currentProduct.sold = this.form.sold ?? 0;
        this.currentProduct.brand = this.form.brand || '';
        this.currentProduct.color = this.form.color;
        this.currentProduct.size = this.form.size;
        this.currentProduct.status = this.form.status;
        this.currentProduct.image = this.form.image;
        this.currentProduct.description = this.form.description;
        this.currentProduct.featureTag = this.form.featureTag;
        this.currentProduct.returnDays = this.form.returnDays;
        this.currentProduct.warrantyDays = this.form.warrantyDays;
        this.currentProduct.returnPolicy = this.form.returnPolicy;
        this.currentProduct.displayOrder = this.form.displayOrder;
        this.currentProduct.reviewCount = this.form.reviewCount;
        this.currentProduct.isDeleted = this.form.isDeleted;
        this.currentProduct.updatedAt = this.formatDate(this.form.updated);
        this.currentProduct.id = this.form.systemId;

        (this.currentProduct as any).discount = this.form.discountInput ?? 0;

        const selectedOrigin = MANUFACTURE_DATA.find(m => m.id === this.form.manufactureCountry);
        this.currentProduct.originCountry = selectedOrigin ? selectedOrigin.name : this.form.manufactureCountry;

        (this.currentProduct as any).rating = this.form.averageRating;

        this.messageService.add({
            severity: 'success',
            summary: 'Đã lưu',
            detail: 'Thông tin sản phẩm đã được cập nhật.',
            life: 2500
        });

        this.router.navigate(['/product']);
    }

    resetForm() {
        if (this.currentProduct) {
            this.populateForm(this.currentProduct);
            this.imagePreview = null;
        }
    }

    private populateForm(source: ProductRow) {
        const manufactureId = MANUFACTURE_DATA.find(m => m.name === source.originCountry)?.id;

        this.form = {
            sku: source.sku,
            name: source.name,
            category: source.category,
            price: source.price,
            stock: source.stock,
            sold: source.sold,
            brand: source.brand,
            color: source.color,
            size: source.size,
            status: source.status,
            created: this.parseDate(source.created),
            description: source.description || '',
            image: source.image,
            manufactureCountry: manufactureId || '1', 
            featureTag: source.featureTag || 'Hot',
            returnDays: source.returnDays ?? 7,
            warrantyDays: source.warrantyDays ?? 0,
            returnPolicy: source.returnPolicy ?? 'Chỉ đổi nếu còn nguyên tag và chưa qua sử dụng.',
            displayOrder: source.displayOrder ?? 1,
            averageRating: (source as any).rating || source.averageRating || 0,
            reviewCount: source.reviewCount ?? 0,
            isDeleted: source.isDeleted ?? false,
            systemId: source.id,
            updated: this.parseDate(source.updatedAt ?? source.created),
            discountInput: (source as any).discount ?? 0 
        };
    }

    get slugValue(): string { return this.form.name ? this.form.name.toLowerCase().replace(/\s+/g, '-') : ''; }

    get originalPrice(): number { 
        const currentPrice = Number(this.form.price) || 0;
        const discount = Number(this.form.discountInput) || 0;
        if (discount <= 0) return currentPrice;
        if (discount >= 100) return 0;
        return Math.round(currentPrice / (1 - discount / 100)); 
    }

    get discountPercent(): number { return this.form.discountInput ?? 0; }
    get returnPolicy(): string { return this.form.returnPolicy; }
    get returnDays(): number { return this.form.returnDays; }
    get warrantyDays(): number { return this.form.warrantyDays; }
    get displayOrder(): number { return this.form.displayOrder; }
    get originCountry(): string { return this.form.manufactureCountry; }
    get featureTag(): string { return this.form.featureTag; }
    get averageRating(): number { return this.form.averageRating; }
    get reviewCount(): number { return this.form.reviewCount; }
    get filledStars(): number { return Math.floor(this.averageRating); }
    get isDeleted(): boolean { return this.form.isDeleted; }
    get systemId(): string { return this.form.systemId; }
    get updatedAt(): string { return this.form.updated ? this.formatDate(this.form.updated) : ''; }

    get thumbnailImages(): { url: string; isVideo?: boolean; videoUrl?: string }[] {
        if (!this.currentProduct) return [];
        const thumbs: { url: string; isVideo?: boolean; videoUrl?: string }[] = [];
        const additional = this.currentProduct.additionalImages ?? [];
        additional.slice(0, 2).forEach((url) => thumbs.push({ url }));
        while (thumbs.length < 2) thumbs.push({ url: this.currentProduct.image });
        thumbs.push({
            url: this.currentProduct.videoThumbnail ?? DEFAULT_VIDEO_THUMB,
            isVideo: true,
            videoUrl: this.currentProduct.videoUrl ?? DEFAULT_VIDEO_URL
        });
        return thumbs;
    }

    getStatusClass(status: 'Active' | 'Inactive') { return status === 'Active' ? 'status-active' : 'status-inactive'; }
    formatCurrency(value: number): string { return value.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' }); }

    private buildOptions(values: (string | null | undefined)[], extraValue?: string) {
        const set = new Set<string>();
        values.forEach((value) => { if (value?.trim()) set.add(value.trim()); });
        if (extraValue?.trim()) set.add(extraValue.trim());
        return Array.from(set).map((value) => ({ label: value, value }));
    }

    private createEmptyForm(): ProductForm {
        return {
            sku: '', name: '', category: null, price: null, stock: null, sold: null, brand: null,
            color: '', size: '', status: 'Active', created: new Date(), description: '', image: '',
            manufactureCountry: '', featureTag: 'Hot', returnDays: 7, warrantyDays: 0,
            returnPolicy: 'Chỉ đổi nếu còn nguyên tag và chưa qua sử dụng.',
            displayOrder: 1, averageRating: 4.5, reviewCount: 120, isDeleted: false, systemId: '', 
            updated: new Date(), discountInput: 0
        };
    }

    private formatDate(date: Date | null): string {
        if (!date) return new Date().toISOString().split('T')[0];
        const year = date.getFullYear();
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const day = date.getDate().toString().padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    private parseDate(value: string): Date {
        const parsed = new Date(value);
        return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
    }
}