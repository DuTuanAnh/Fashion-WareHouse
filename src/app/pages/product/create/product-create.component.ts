import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ProductRow, PRODUCT_DATA } from '../product-data';
import { BRAND_DATA } from '../brand-data';                                                                                                         
import { MANUFACTURE_DATA } from '../manufacture-data';
import { SIZE_DATA } from '../size-data';
import { COLOR_DATA } from '../color-data';

type ProductForm = {
  sku: string;
  name: string;
  category: string | null;
  price: number | null;
  stock: number | null;
  sold: number | null;
  brand: number | null;
  manufacture: number | null;
  color: string;
  size: string;
  status: 'Active' | 'Inactive';
  created: Date | null;

  averageRating: number;
  reviewCount: number;
  isDeleted: boolean;
  systemId: string;
  updated: Date | null;

  originCountry: string;
  featureTag: string;
  returnDays: number;
  warrantyDays: number;
  returnPolicy: string;
  displayOrder: number;

  image: string;
  thumbnails?: string[];
  discountInput: number | null; 
};


@Component({
    selector: 'app-product-create',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        RouterModule,
        ButtonModule,
        InputTextModule,
        SelectModule,
        DatePickerModule,
        ToastModule,
    ],
    providers: [MessageService],
    templateUrl: './product-create.component.html',
    styleUrls: ['./product-create.component.scss']
})
export class ProductCreateComponent implements OnInit {
    form: ProductForm = this.createEmptyForm();
    loaded = false;

    constructor(
        private router: Router,
        private messageService: MessageService
    ) {}

    ngOnInit(): void {
        this.loaded = true;
    }

    cancel() {
        this.router.navigate(['/product']);
    }

    get categoryOptions() {
        return Array.from(new Set(PRODUCT_DATA.map(p => p.category)))
            .map(v => ({ label: v, value: v }));
    }

    get brandOptions() {
        return BRAND_DATA
            .filter(b => b.status === 'Active')
            .map(b => ({
                label: b.brand_name,
                value: b.brand_id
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
    

    get originOptions() {
        return this.buildOptions(
            PRODUCT_DATA.map(p => p.originCountry ?? 'Việt Nam'),
            this.form.originCountry
        );
    }

    get featureTagOptions() {
        return this.buildOptions(
            PRODUCT_DATA.map(p => p.featureTag ?? 'Hot').concat(['New Arrival', 'sale']),
            this.form.featureTag
        );
    }

    get colorOptions() {
        return COLOR_DATA.map(c => ({
            label: c.label,
            value: c.id
        }));
    }

    get sizeOptions() {
        if (!this.form.category) {
            return SIZE_DATA.map(s => ({ label: s.label, value: s.id }));
        }

        const cat = this.form.category.toLowerCase();
        let localGroup: 'quan-ao' | 'giay-dep' | 'phu-kien' | 'khac' = 'khac';

        if (cat.includes('áo') || cat.includes('quần') || cat.includes('đầm')) {
            localGroup = 'quan-ao';
        } else if (cat.includes('giày') || cat.includes('dép')) {
            localGroup = 'giay-dep';
        } else if (cat.includes('túi') || cat.includes('dây') || cat.includes('khăn')) {
            localGroup = 'phu-kien';
        }

        const groupMap: Record<'quan-ao' | 'giay-dep' | 'phu-kien' | 'khac', 'clothing' | 'shoes' | 'accessories' | 'other'> = {
            'quan-ao': 'clothing',
            'giay-dep': 'shoes',
            'phu-kien': 'accessories',
            'khac': 'other'
        };

        const mappedGroup = groupMap[localGroup];

        return SIZE_DATA
            .filter(s => s.group === mappedGroup)
            .map(s => ({ label: s.label, value: s.id }));
    }

    toggleStatus() {
        this.form.status = this.form.status === 'Active' ? 'Inactive' : 'Active';
    }

    removeImage(type: 'banner' | 'thumb', index?: number) {
        if (type === 'banner') {
            this.form.image = '';
        } else if (index !== undefined && this.form.thumbnails) {
            this.form.thumbnails[index] = '';
        }
    }

    uploadImage(event: Event, type: 'banner' | 'thumb', index?: number) {
        const file = (event.target as HTMLInputElement).files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => {
            const result = reader.result as string;
            if (type === 'banner') {
                this.form.image = result;
            } else if (index !== undefined) {
                if (!this.form.thumbnails) this.form.thumbnails = []; 
                this.form.thumbnails[index] = result;
            }
        };
        reader.readAsDataURL(file);
    }



    saveProduct() {
        const brand = BRAND_DATA.find(b => b.brand_id === this.form.brand);
        const manu = MANUFACTURE_DATA.find(m => m.id === String(this.form.manufacture));
        
        const selectedColorLabel = COLOR_DATA.find(c => c.id === this.form.color)?.label || this.form.color;

        const newProduct: ProductRow = {
            id: this.form.systemId && this.form.systemId.trim() !== '' 
                ? this.form.systemId 
                : crypto.randomUUID(),

            sku: this.form.sku,
            name: this.form.name,
            category: this.form.category ?? '',
            price: this.form.price ?? 0,
            stock: this.form.stock ?? 0,
            sold: this.form.sold ?? 0,
            brand: brand?.brand_name ?? '',
            originCountry: manu?.name ?? '',

            color: selectedColorLabel,
            size: this.form.size,
            status: this.form.status,
            image: (this.form.thumbnails && this.form.thumbnails[0]) ? this.form.thumbnails[0] : this.form.image,

            created: this.formatDate(this.form.created),
            updatedAt: this.formatDate(new Date()),

            featureTag: this.form.featureTag,
            returnDays: this.form.returnDays,
            warrantyDays: this.form.warrantyDays,
            returnPolicy: this.form.returnPolicy,
            displayOrder: this.form.displayOrder,

            averageRating: this.form.averageRating,
            reviewCount: this.form.reviewCount,
            isDeleted: this.form.isDeleted,
            manufacture: manu?.name ?? '',
            
            
            // @ts-ignore
            discount: this.form.discountInput ?? 0
        };


        PRODUCT_DATA.unshift(newProduct);

        this.messageService.add({
            severity: 'success',
            summary: 'Đã thêm',
            detail: 'Sản phẩm mới đã được tạo',
            life: 2500
        });

        this.router.navigate(['/product']);
    }

    get slugValue(): string {
        return this.form.name
            ? this.form.name.toLowerCase().replace(/\s+/g, '-')
            : '';
    }

    get originalPrice(): number {
    const currentPrice = Number(this.form.price) || 0;
    const discount = Number(this.form.discountInput) || 0;
    
    if (discount <= 0) return currentPrice;
    if (discount >= 100) return 0; 
    return Math.round(currentPrice / (1 - discount / 100));
}

    get discountPercent(): number {
        return this.form.discountInput ?? 0;
    }

    getStatusClass(status: 'Active' | 'Inactive') {
        return status === 'Active' ? 'status-active' : 'status-inactive';
    }

    formatCurrency(value: number): string {
        return value.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });
    }

    private buildOptions(values: (string | null | undefined)[], extra?: string) {
        const set = new Set<string>();
        values.forEach(v => v && set.add(v.trim()));
        extra && set.add(extra.trim());
        return Array.from(set).map(v => ({ label: v, value: v }));
    }

    private createEmptyForm(): ProductForm {
        return {
            sku: '',
            name: '',
            category: null,
            price: null,
            stock: null,
            sold: null,
            brand: null,
            manufacture: null,
            color: '',
            size: '',
            status: 'Active',
            created: new Date(),

            averageRating: 0,
            reviewCount: 0,
            isDeleted: false,
            systemId: '',
            updated: new Date(),

            originCountry: 'Việt Nam',
            featureTag: 'Hot',
            returnDays: 7,
            warrantyDays: 0,
            returnPolicy: '',
            displayOrder: 1,

            image: '',
            thumbnails: [],
            discountInput: 0 
        };
    }

    private formatDate(date: Date | null): string {
        if (!date) return '';
        return date.toISOString().split('T')[0];
    }
}