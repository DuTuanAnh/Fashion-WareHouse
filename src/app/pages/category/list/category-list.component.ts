import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router'; 
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TreeTableModule } from 'primeng/treetable'; 
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { TreeNode, ConfirmationService } from 'primeng/api';
import { CategoryFilterService } from '../category-filter.service';
import { AppSidebar } from '../../../layout/component/app.sidebar';
import { CATEGORY_DATA, CategoryRow } from '../category-data'; 

@Component({
    selector: 'app-category-list',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        RouterModule,
        ButtonModule,
        InputTextModule,
        TreeTableModule, 
        ConfirmDialogModule,
        AppSidebar
    ],
    providers: [ConfirmationService],
    templateUrl: './category-list.component.html',
    styleUrls: ['./category-list.component.scss']
})
export class CategoryListComponent implements OnInit {
    categories = CATEGORY_DATA;

    categoryTree: TreeNode[] = [];
    selectedCategories: any[] = [];

    constructor(
        public filterService: CategoryFilterService,
        private confirmationService: ConfirmationService,
        private router: Router 
    ) {}

    viewDetail(code: string) {
        this.router.navigate(['/category/detail', code]);
    }

    goToEdit(code: string) {
        this.router.navigate(['/category/edit', code]);
    }

    ngOnInit() {
        this.updateTreeData();
        this.filterService.filterChanged.subscribe(() => {
            this.updateTreeData();
        });
    }

    private buildCategoryTree(data: CategoryRow[]): TreeNode[] {
        const map: { [key: string]: TreeNode } = {};
        
        data.forEach(item => {
            map[item.name] = {
                data: item,
                children: [],
                expanded: true 
            };
        });

        const tree: TreeNode[] = [];
        data.forEach(item => {
            if (item.parent !== '—' && map[item.parent]) {
                map[item.parent].children?.push(map[item.name]);
            } else {
                tree.push(map[item.name]);
            }
        });
        return tree;
    }

    updateTreeData() {
        const filtered = this.applyLocalFilters();
        this.categoryTree = this.buildCategoryTree(filtered);
    }

    private applyLocalFilters(): CategoryRow[] {
        const f = this.filterService.filters;
        return this.categories.filter((category) => {
            const matchesParent = f.parent ? category.parent === f.parent : true;
            const matchesLevel = f.level ? `Level ${category.level}` === f.level : true;
            const matchesStatus = f.status !== 'all' ? category.status === f.status : true;
            const term = f.search.trim().toLowerCase();
            const matchesSearch = term ? 
                category.code.toLowerCase().includes(term) || category.name.toLowerCase().includes(term) : true;
            
            return matchesParent && matchesLevel && matchesStatus && matchesSearch;
        });
    }

    getStatusClass(status: 'Active' | 'Inactive') {
        return status === 'Active' ? 'status-active' : 'status-inactive';
    }

    confirmDelete(code: string) {
        this.confirmationService.confirm({
            message: 'Bạn có chắc chắn muốn xóa danh mục này không?',
            header: 'Xác nhận xóa',
            icon: 'pi pi-exclamation-triangle',
            acceptLabel: 'Xóa',
            rejectLabel: 'Quay lại',
            accept: () => {
                const index = CATEGORY_DATA.findIndex(c => c.code === code);
                if (index !== -1) {
                    CATEGORY_DATA.splice(index, 1);
                    this.updateTreeData(); 
                }
            }
        });
    }

    applyFilters() {
        this.updateTreeData();
    }

    resetFilters() {
        this.filterService.resetFilters();
        this.updateTreeData();
    }
}