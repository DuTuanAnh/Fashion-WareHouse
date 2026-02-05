import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ProductRow, PRODUCT_DATA, DEFAULT_BANNER, DEFAULT_VIDEO_THUMB, DEFAULT_VIDEO_URL } from '../product-data';

@Component({
    selector: 'app-product-detail',
    standalone: true,
    imports: [CommonModule, RouterModule, ButtonModule, InputTextModule],
    templateUrl: './product-detail.component.html',
    styleUrls: ['./product-detail.component.scss']
})
export class ProductDetailComponent implements OnInit {
    product?: ProductRow;

    constructor(private route: ActivatedRoute, private router: Router) {}

    ngOnInit(): void {
        const paramId = this.route.snapshot.paramMap.get('id');
        if (paramId) {
            this.product = PRODUCT_DATA.find((item) => item.id === paramId);
        }

        if (!this.product) {
            this.router.navigate(['/product']);
        }
    }

    goBack(): void {
        this.router.navigate(['/product']);
    }

    formatCurrency(value: number): string {
        return value.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });
    }

    get slugValue(): string {
        if (!this.product) return '';
        return this.product.name.toLowerCase().replace(/\s+/g, '-');
    }

    get originalPrice(): number {
        if (!this.product) return 0;
        const discount = (this.product as any).discount || 0;
        if (discount <= 0) return this.product.price;
        return Math.round(this.product.price / (1 - discount / 100));
    }

    get discountPercent(): number {
        if (!this.product) return 0;
        return (this.product as any).discount || 0;
    }

    get colorTags(): string[] {
        if (!this.product) return [];
        return this.product.color.split(',').map((v) => v.trim()).filter((v) => v.length);
    }

    get sizeTags(): string[] {
        if (!this.product) return [];
        return this.product.size.split(',').map((v) => v.trim()).filter((v) => v.length);
    }

    get thumbnailImages(): { url: string; isVideo?: boolean; videoUrl?: string }[] {
        if (!this.product) return [];
        const thumbs: { url: string; isVideo?: boolean; videoUrl?: string }[] = [];
        const additional = this.product.additionalImages ?? [];
        additional.slice(0, 2).forEach((url) => thumbs.push({ url }));
        while (thumbs.length < 2) thumbs.push({ url: this.product.image });
        thumbs.push({
            url: this.product.videoThumbnail ?? DEFAULT_VIDEO_THUMB,
            isVideo: true,
            videoUrl: this.product.videoUrl ?? DEFAULT_VIDEO_URL
        });
        return thumbs;
    }

    get mediaBanner(): string { return this.product?.bannerImage ?? DEFAULT_BANNER; }
    get returnPolicy(): string { return this.product?.returnPolicy ?? 'Chỉ đổi nếu còn nguyên tag và chưa qua sử dụng.'; }
    get returnDays(): number { return this.product?.returnDays ?? 7; }
    get warrantyDays(): number { return this.product?.warrantyDays ?? 0; }
    get displayOrder(): number { return this.product?.displayOrder ?? 1; }
    get originCountry(): string { return this.product?.originCountry ?? 'Việt Nam'; }
    get featureTag(): string { return this.product?.featureTag ?? 'Hot'; }
    get averageRating(): number { return this.product?.averageRating ?? 4.5; }
    get reviewCount(): number { return this.product?.reviewCount ?? 120; }
    get filledStars(): number { return Math.floor(this.averageRating); }
    get isDeleted(): boolean { return this.product?.isDeleted ?? false; }
    get systemId(): string { return this.product?.id ?? ''; }
    get updatedAt(): string { return this.product?.updatedAt ?? this.product?.created ?? ''; }

    getStatusClass(status: 'Active' | 'Inactive') {
        return status === 'Active' ? 'status-active' : 'status-inactive';
    }
}