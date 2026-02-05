import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { CategoryRow, CATEGORY_DATA } from '../category-data';

@Component({
    selector: 'app-category-detail',
    standalone: true,
    imports: [CommonModule, RouterModule, ButtonModule, InputTextModule],
    templateUrl: './category-detail.component.html',
    styleUrls: ['./category-detail.component.scss']
})
export class CategoryDetailComponent implements OnInit {
    category: CategoryRow | undefined;
    readonly descriptionText = `Chuyên cung cấp các mẫu quần tây-jeans nam với chất liệu vải cao cấp, chống nhăn, dáng chuẩn Slim-fit và Regular-fit. Phù hợp cho môi trường văn phòng, hội nghị và các sự kiện trang trọng.`;

    constructor(private route: ActivatedRoute, private router: Router) {}

    ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
        const codeFromUrl = params.get('code'); 
        if (codeFromUrl) {
            this.category = CATEGORY_DATA.find((item) => item.code === codeFromUrl);
            console.log('Dữ liệu tìm thấy:', this.category); 
        }
    });
}

    slug(name: string) {
        return name.toLowerCase().replace(/\s+/g, '-');
    }

    goBack() {
        this.router.navigate(['/category/list']);
    }
}
