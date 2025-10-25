import { Brands } from './../../../core/interfaces/brands';
import { Product } from './../../../core/interfaces/product';
import { Brand } from './../../../core/interfaces/all-orders';
import { BrandsService } from './../../../core/services/brands/brands.service';
import { HttpClient } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { EmptyPageComponent } from '../empty-page/empty-page.component';
import { CategoryFilterPipe } from '../../../core/pipes/filteration/categoryFilter/category-filter.pipe';
import { CommonModule } from '@angular/common';
import { CardComponent } from '../../../shared/component/card/card.component';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { AllProductsService } from '../../../core/services/products/all-products.service';
import { ToastrService } from 'ngx-toastr';
import { ProductDetailsComponent } from '../product-details/product-details.component';
import { BrandFilterPipe } from '../../../core/pipes/brand-filter/brand-filter.pipe';

@Component({
  selector: 'app-specific-brand',
  imports: [EmptyPageComponent, BrandFilterPipe, CommonModule, CardComponent,FormsModule],
  templateUrl: './specific-brand.component.html',
  styleUrl: './specific-brand.component.scss'
})
export class SpecificBrandComponent {
private brandsService:BrandsService=inject(BrandsService)
private activatedRoute:ActivatedRoute=inject(ActivatedRoute)
  private allProductsService = inject(AllProductsService);
  private toastr = inject(ToastrService);
  productsList = signal<Product[]>([]);
stockStatusList = signal<string[]>([]);
  searchInput = signal<string>('');
brandId=signal<string|null>('')
  brand=signal<Brands>({} as Brands);
  ngOnInit(): void {
   this.activatedRoute.paramMap.subscribe({
      next: (params) => {
        const brandId = params.get('brandId');
        if (brandId) {
          this.loadBrand(brandId);
          this.loadProducts();
        } else {
          this.toastr.error('Invalid category ID');
        }
      },
      error: () => this.toastr.error('Error reading category route parameters')
    });
  }
loadBrand(brandId: string): void {
    this.brandsService.getSpecBrands(brandId).subscribe({
      next: (res) => {
        this.brand.set(res.data);
        console.log('📦 Loaded brand:', res.data.name);
      },
      error: (err) => this.toastr.error(err?.error?.message || 'Failed to load category')
    });
  }
  loadProducts(): void {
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
setStockStatus(products: Product[]): void {
  const updated: Product[] = products.map((p: Product) => ({
    ...p,
    stockStatus: (p.quantity ?? 0) > 0 ? 'In Stock' : 'Out Of Stock'
  }));

  this.productsList.set(updated);
  this.stockStatusList.set(updated.map((p: Product) => p.stockStatus!));
}
 getSpeBrands(bId:string){
    this.brandsService.getSpecBrands(bId).subscribe((res)=>{
      this.brand.set(res.data);
    })
  }
    filteredProducts = computed(() =>
    new BrandFilterPipe().transform(
      this.productsList(),
      this.searchInput(),
      this.brand()?._id
    )
  );
}
