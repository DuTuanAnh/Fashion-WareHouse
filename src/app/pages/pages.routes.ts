import { Routes } from '@angular/router';

export default [
    {
        path: 'category',
        loadComponent: () => import('./category/category.component').then(m => m.CategoryComponent)
    },
    {
        path: 'product/list',
        loadComponent: () => import('./product/list/product-list.component').then(m => m.ProductListComponent)
    },
    {
        path: 'product/create',
        loadComponent: () => import('./product/create/product-create.component').then(m => m.ProductCreateComponent)
    },
    {
        path: 'product/edit/:id',
        loadComponent: () => import('./product/edit/product-edit.component').then(m => m.ProductEditComponent)
    },
    {
        path: 'product/detail/:id',
        loadComponent: () => import('./product/detail/product-detail.component').then(m => m.ProductDetailComponent)
    },
    { path: '', redirectTo: 'category', pathMatch: 'full' },
    { path: '**', redirectTo: '/notfound' }
] as Routes;