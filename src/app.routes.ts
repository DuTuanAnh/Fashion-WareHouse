import { Routes } from '@angular/router';
import { AppLayout } from './app/layout/component/app.layout';
import { CategoryListComponent } from '@/pages/category/list/category-list.component';
import { CategoryCreateComponent } from './app/pages/category/create/category-create.component';
import { CategoryEditComponent } from './app/pages/category/edit/category-edit.component';
import { CategoryDetailComponent } from './app/pages/category/detail/category-detail.component';
import { ProductListComponent } from './app/pages/product/list/product-list.component';
import { ProductCreateComponent } from '@/pages/product/create/product-create.component';
import { ProductEditComponent } from '@/pages/product/edit/product-edit.component';
import { ProductDetailComponent } from '@/pages/product/detail/product-detail.component';

export const appRoutes: Routes = [
    {
        path: '',
        component: AppLayout,
        children: [
            { path: '', component: CategoryListComponent },
            { path: 'category', component: CategoryListComponent },
            { path: 'category/list', component: CategoryListComponent },
            { path: 'category/create', component: CategoryCreateComponent },
            { path: 'category/edit/:code', component: CategoryEditComponent },
            { path: 'category/detail/:code', component: CategoryDetailComponent },
            { path: 'product', component: ProductListComponent },
            { path: 'product/create',component: ProductCreateComponent },
            { path: 'product/edit/:id', component: ProductEditComponent },
            { path: 'product/detail/:id', component: ProductDetailComponent }
        ]
    },
    { path: 'auth', loadChildren: () => import('./app/pages/auth/auth.routes') },
    { path: '**', redirectTo: '/notfound' }
];
