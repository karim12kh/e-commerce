

import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CategoriesService } from '../../../core/services/categories/categories.service';
import { AllProductsService } from '../../../core/services/products/all-products.service';
import { Category } from '../../../core/interfaces/category';
import { Product } from '../../../core/interfaces/product';
import { EmptyPageComponent } from '../empty-page/empty-page.component';
import { ProductsComponent } from '../products/products.component';
import { CategoryFilterPipe } from '../../../core/pipes/filteration/categoryFilter/category-filter.pipe';
import { CommonModule, DatePipe } from '@angular/common';
import { CardComponent } from "../../../shared/component/card/card.component";
import { FormsModule, NgModel } from '@angular/forms';

@Component({
  selector: 'app-specific-category',
  standalone: true,
  imports: [EmptyPageComponent, CategoryFilterPipe, CommonModule, CardComponent,FormsModule,DatePipe],
  templateUrl: './specific-category.component.html',
  styleUrls: ['./specific-category.component.scss']
})
export class SpecificCategoryComponent implements OnInit {
  private activatedRoute = inject(ActivatedRoute);
  private toastr = inject(ToastrService);
  private categoriesService = inject(CategoriesService);
  private allProductsService = inject(AllProductsService);

  category = signal<Category | null>(null);
  productsList = signal<Product[]>([]);
  stockStatusList = signal<string[]>([]);
  searchInput = signal<string>('');
  text:string='';


  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe({
      next: (params) => {
        const catId = params.get('catId');
        if (catId) {
          this.loadCategory(catId);
          this.loadProducts();
        } else {
          this.toastr.error('Invalid category ID');
        }
      },
      error: () => this.toastr.error('Error reading category route parameters')
    });
  }

  private loadCategory(catId: string): void {
    this.categoriesService.getSpeCategoeies(catId).subscribe({
      next: (res) => {
        this.category.set(res.data);
        console.log('📦 Loaded category:', res.data.name);
      },
      error: (err) => this.toastr.error(err?.error?.message || 'Failed to load category')
    });
  }

  private loadProducts(): void {
    this.allProductsService.getProducts().subscribe({
      next: (res) => {
        const products: Product[] = res.data ?? [];
        this.productsList.set(products);
        this.setStockStatus(products);

        console.log('✅ All Products:', products.length);
        console.log('Sample product category IDs:', products.map((p: Product) => p.category?._id));
      },
      error: () => this.toastr.error('Error loading products')
    });
  }

 private setStockStatus(products: Product[]): void {
  const updated: Product[] = products.map((p: Product) => ({
    ...p,
    stockStatus: (p.quantity ?? 0) > 0 ? 'In Stock' : 'Out Of Stock'
  }));

  this.productsList.set(updated);
  this.stockStatusList.set(updated.map((p: Product) => p.stockStatus!));
}
}
