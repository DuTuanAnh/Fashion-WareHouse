import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputGroupModule } from 'primeng/inputgroup';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { MessageService, ConfirmationService } from 'primeng/api';
import { RouterModule } from '@angular/router';
import { AppSidebar } from '../../../layout/component/app.sidebar';
import { ProductRow, PRODUCT_DATA } from '../product-data';

type StockFilter = 'all' | 'in' | 'out';

interface ProductFilters {
    search: string;
    categoryId: string | null;
    status: 'all' | 'Active' | 'Inactive';
    color: string | null;
    size: string | null;
    brand: string | null;
    stock: StockFilter;
    startDate: Date | null;
    endDate: Date | null;
}

@Component({
    selector: 'app-product-list',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TableModule,
        ButtonModule,
        InputTextModule,
        InputGroupModule,
        SelectModule,
        DatePickerModule,
        TagModule,
        ToastModule,
        ConfirmDialogModule,
        RouterModule,
        AppSidebar
    ],
    providers: [MessageService, ConfirmationService],
    templateUrl: './product-list.component.html',
    styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent {
    filters: ProductFilters = {
        search: '',
        categoryId: null,
        status: 'all',
        color: null,
        size: null,
        brand: null,
        stock: 'all',
        startDate: null,
        endDate: null
    };

    products = PRODUCT_DATA;
    selectedProducts: ProductRow[] = [];

    constructor(private messageService: MessageService, private confirmationService: ConfirmationService) {}

    get filteredProducts(): ProductRow[] {
        return this.products.filter((product) => {
            if (product.isDeleted) {
                return false;
            }
            const term = this.filters.search.trim().toLowerCase();
            const matchesSearch = term
                ? product.name.toLowerCase().includes(term) || product.sku.toLowerCase().includes(term)
                : true;
            const matchesCategory = this.filters.categoryId ? product.category === this.filters.categoryId : true;
            const matchesStatus =
                this.filters.status !== 'all' ? product.status === this.filters.status : true;
            const matchesColor = this.filters.color ? product.color.includes(this.filters.color) : true;
            const matchesSize = this.filters.size ? product.size.includes(this.filters.size) : true;
            const matchesBrand = this.filters.brand ? product.brand === this.filters.brand : true;
            const matchesStock =
                this.filters.stock === 'all'
                    ? true
                    : this.filters.stock === 'in'
                    ? product.stock > 0
                    : product.stock <= 0;
            const createdDate = new Date(product.created);
            const matchesStart = this.filters.startDate ? createdDate >= this.filters.startDate : true;
            const matchesEnd = this.filters.endDate ? createdDate <= this.filters.endDate : true;

            return (
                matchesSearch &&
                matchesCategory &&
                matchesStatus &&
                matchesColor &&
                matchesSize &&
                matchesBrand &&
                matchesStock &&
                matchesStart &&
                matchesEnd
            );
        });
    }

    get categoryOptions() {
        return Array.from(
            new Set(this.products.map((product: ProductRow) => product.category))
        ).map((category) => ({
            label: category,
            value: category
        }));
    }

    get colorOptions() {
        const colors = new Set<string>();
        this.products.forEach((product: ProductRow) =>
            product.color
                .split(',')
                .map((value) => value.trim())
                .forEach((color) => colors.add(color))
        );
        return Array.from(colors).map((color) => ({ label: color, value: color }));
    }

    get sizeOptions() {
        const sizes = new Set<string>();
        this.products.forEach((product: ProductRow) =>
            product.size
                .split(',')
                .map((value) => value.trim())
                .forEach((size) => sizes.add(size))
        );
        return Array.from(sizes).map((size) => ({ label: size, value: size }));
    }

    get brandOptions() {
        return Array.from(new Set(this.products.map((product: ProductRow) => product.brand))).map((brand) => ({
            label: brand,
            value: brand
        }));
    }

    resetFilters() {
        this.filters = {
            search: '',
            categoryId: null,
            status: 'all',
            color: null,
            size: null,
            brand: null,
            stock: 'all',
            startDate: null,
            endDate: null
        };
    }

    confirmDelete(product: ProductRow) {
        this.confirmationService.confirm({
            message: `Bạn có đồng ý xóa ${product.name} không? Thao tác này không thể hoàn tác.`,
            acceptLabel: 'Xác nhận',
            rejectLabel: 'Hủy bỏ',
            acceptButtonStyleClass: 'p-button-success',
            rejectButtonStyleClass: 'p-button-secondary',
            accept: () => this.softDelete(product)
        });
    }

    private softDelete(product: ProductRow) {
        product.isDeleted = true;
        this.selectedProducts = this.selectedProducts.filter((item) => item.id !== product.id);
        this.messageService.add({ severity: 'success', summary: 'Đã xóa', detail: 'Xóa sản phẩm thành công' });
    }

    formatCurrency(value: number) {
        return value.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });
    }

    applyFilters() {
        
    }
}
