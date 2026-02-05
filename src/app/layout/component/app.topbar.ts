import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PRIMARY_MENU_LINKS } from './app.menu';

@Component({
    selector: 'app-topbar',
    standalone: true,
    imports: [RouterModule, CommonModule],
    template: `
        <header class="custom-topbar">
            <div class="top-row">
                <div class="logo-wrapper">
                    <div class="logo-frame">
                        <img src="assets/images/my-logo.png" alt="" />
                    </div>
                    <div class="logo-text">
                        <span>Fashion</span>
                        <small>Workspace</small>
                    </div>
                </div>
                <div class="right">
                    <button class="topbar-pill language">
                        <img src="https://flagcdn.com/16x12/vn.png" alt="Vietnam" />
                        Tiếng Việt
                        <i class="pi pi-angle-down"></i>
                    </button>
                    <button class="topbar-pill muted">Hỗ trợ</button>
                    <button class="topbar-pill muted">Góp ý</button>
                    <div class="icon-group">
                        <button class="icon-btn">
                            <i class="pi pi-bell"></i>
                        </button>
                        <button class="icon-btn">
                            <i class="pi pi-calendar"></i>
                        </button>
                        <button class="icon-btn">
                            <i class="pi pi-envelope"></i>
                        </button>
                        <button class="icon-btn user">
                            <i class="pi pi-user"></i>
                        </button>
                    </div>
                </div>
            </div>
            <nav class="primary-menu">
                <a
                    *ngFor="let item of menuItems"
                    [routerLink]="item.route"
                    class="menu-link"
                    routerLinkActive="active"
                    [routerLinkActiveOptions]="{ exact: true }"
                    >{{ item.label }}</a
                >
            </nav>
        </header>
    `,
    styles: [
        `
            .custom-topbar {
                background: #fff;
                box-shadow: 0 8px 25px rgba(15, 23, 42, 0.1);
                position: sticky;
                top: 0;
                z-index: 10;
                border-bottom: none;
            }

            .top-row {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 0.85rem 2rem;
                gap: 1rem;
            }

            .logo-wrapper {
                display: flex;
                align-items: center;
                gap: 0.85rem;
            }

            .logo-frame {
                width: 48px;
                height: 48px;
                border-radius: 50%;
                border: 2px solid rgba(16, 185, 129, 0.25);
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .logo-frame img {
                width: 70%;
                height: 70%;
                object-fit: contain;
            }

            .logo-text span {
                font-weight: 600;
                font-size: 1.2rem;
                color: #111827;
                display: block;
            }

            .logo-text small {
                color: #6b7280;
                font-size: 0.75rem;
            }

            .primary-menu {
                background: #cbd5b1;
                padding: 1rem 2rem;
                display: flex;
                gap: 2rem;
                margin: 0;
                font-weight: 600;
                color: #0f172a;
                justify-content: flex-start;
                border: none;
                box-shadow: none;
            }

            .primary-menu .menu-link {
                color: inherit;
                text-decoration: none;
                padding-bottom: 0.1rem;
                border-bottom: 3px solid transparent;
            }

            .primary-menu .menu-link.active {
                border-color: #0f172a;
            }

            .right {
                display: flex;
                align-items: center;
                gap: 1.25rem;
            }

            .topbar-pill {
                border: 1px solid #d1d5db;
                border-radius: 999px;
                padding: 0.35rem 1rem;
                background: #fff;
                color: #1f2937;
                display: flex;
                align-items: center;
                gap: 0.45rem;
                font-size: 0.95rem;
            }

            .topbar-pill.language {
                border-color: rgba(59, 130, 246, 0.2);
                background: #eff6ff;
            }

            .topbar-pill.language img {
                width: 18px;
                height: 14px;
                border-radius: 2px;
            }

            .topbar-pill.muted {
                border-color: transparent;
                background: transparent;
                color: #374151;
            }

            .icon-group {
                display: flex;
                align-items: center;
                gap: 0.65rem;
            }

            .icon-btn {
                width: 44px;
                height: 44px;
                border-radius: 50%;
                border: 1px solid #e5e7eb;
                background: #fff;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                color: #374151;
                font-size: 1rem;
            }

            .icon-btn.user {
                border-color: #34d399;
                color: #059669;
            }
        `
    ]
})
export class AppTopbar {
    menuItems = PRIMARY_MENU_LINKS;
}
