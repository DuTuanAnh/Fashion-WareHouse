import { Component, ContentChild, OnDestroy, OnInit, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, NavigationEnd } from '@angular/router';
import { Subject, filter, takeUntil } from 'rxjs';
import { InputTextModule } from 'primeng/inputtext';
import { InputGroupModule } from 'primeng/inputgroup';
import { SelectModule } from 'primeng/select';
import { RadioButtonModule } from 'primeng/radiobutton';
import { DatePickerModule } from 'primeng/datepicker';
import { ButtonModule } from 'primeng/button';
import { CategoryFilterService } from '../../pages/category/category-filter.service';

@Component({
    selector: 'app-sidebar',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        InputTextModule,
        InputGroupModule,
        SelectModule,
        RadioButtonModule,
        DatePickerModule,
        ButtonModule
    ],
    templateUrl: './app.sidebar.html',
    styleUrls: ['./app.sidebar.scss']
})
export class AppSidebar implements OnInit, OnDestroy {
    isCategoryRoute = false;
    private destroy$ = new Subject<void>();
    @ContentChild('sidebarContent', { read: TemplateRef }) customSidebar?: TemplateRef<unknown>;

    constructor(private router: Router, public filterService: CategoryFilterService) {}

    ngOnInit() {
        this.updateRoute(this.router.url);
        this.router.events
            .pipe(
                filter((event): event is NavigationEnd => event instanceof NavigationEnd),
                takeUntil(this.destroy$)
            )
            .subscribe((event) => this.updateRoute(event.urlAfterRedirects));
    }

    ngOnDestroy() {
        this.destroy$.next();
        this.destroy$.complete();
    }

    applyFilters() {
        this.filterService.applyFilters();
    }

    resetFilters() {
        this.filterService.resetFilters();
    }

    private updateRoute(url: string) {
        this.isCategoryRoute = url.includes('/category');
    }
}
