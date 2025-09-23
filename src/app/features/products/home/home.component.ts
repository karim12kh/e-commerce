import { Component, inject, signal } from '@angular/core';
import { AllProductsService } from '../../../core/services/products/all-products.service';
import { Product } from '../../../core/interfaces/product';
import { MainSliderComponent } from "./main-slider/main-slider.component";
import { ProductSliderComponent } from "./product-slider/product-slider.component";
import { ProductsSharedComponent } from "../../../shared/component/products-shared/products-shared.component";

@Component({
  selector: 'app-home',
  imports: [MainSliderComponent, ProductSliderComponent, ProductsSharedComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
private allProductsService=inject(AllProductsService);  
productList=signal<Product[]>([]);

ngOnInit(): void {
this.allProductsService.getProducts().subscribe({
next:(res)=>{
  this.productList.set(res.data);},
error:(err)=>{console.log(err);}  
}
); }






















}
